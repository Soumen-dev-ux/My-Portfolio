// Delivered by Originkit · stack: nextjs · styling: tailwind
"use client";

import {
    useState,
    useEffect,
    useCallback,
    useRef,
    type CSSProperties,
} from "react"

const useIsStaticRenderer = () => false

interface Slide {
    image?: { src?: string; srcSet?: string; alt?: string }
    title?: string
    number?: string
    category?: string
    monogram?: string
    monogramColor?: string
    glowColor?: string
    status?: string
}

type AutoplayDir = "leftToRight" | "rightToLeft"
type TitleCorner = "topLeft" | "topRight" | "bottomLeft" | "bottomRight"

interface Smooth3DSlideshowProps {
    slides?: Slide[]
    cardWidth?: number
    cardHeight?: number
    radius?: number
    tilt?: number
    sideTilt?: number
    gap?: number
    opacity?: number
    transition?: any
    autoplay?: boolean
    continuous?: boolean
    speed?: number // slides per second in continuous mode
    paused?: boolean
    autoplayDirection?: AutoplayDir
    showTitle?: boolean
    titleFont?: CSSProperties
    titleColor?: string
    titlePosition?: {
        position?: TitleCorner
        paddingLeft?: number
        paddingRight?: number
        paddingTop?: number
        paddingBottom?: number
    }
    style?: CSSProperties
    activeIndex?: number
    onActiveChange?: (index: number) => void
    onCardClick?: (index: number) => void
}

const DEFAULT_SLIDES: Slide[] = [
    {
        image: {
            src: "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/316d1761-fd79-4ca9-b8d4-f2bb20521a00/w=800",
        },
        title: "For Sitting\nMetal\nMinimal",
    },
    {
        image: {
            src: "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/aeaa0756-9647-4f6c-d900-204bd25e4a00/w=800",
        },
        title: "For Living\nConcrete\nForm",
    },
    {
        image: {
            src: "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/34ce1842-4b7a-4d52-0302-38582c341700/w=800",
        },
        title: "For Working\nSteel\nClean",
    },
]

const PERSPECTIVE = 1600
const SCALE_STEP = 0.16
const MAX_VISIBLE = 2
const DEPTH = 240

function cssTransition(t: any): { dur: number; ease: string } {
    const dur = t && typeof t.duration === "number" ? t.duration : 0.6
    let ease = "cubic-bezier(0.22, 1, 0.36, 1)"
    const e = t?.ease
    if (Array.isArray(e) && e.length === 4) {
        ease = `cubic-bezier(${e[0]}, ${e[1]}, ${e[2]}, ${e[3]})`
    } else if (typeof e === "string") {
        const map: Record<string, string> = {
            linear: "linear",
            easeIn: "ease-in",
            easeOut: "ease-out",
            easeInOut: "ease-in-out",
        }
        ease = map[e] || "ease"
    }
    return { dur, ease }
}

export default function Smooth3DSlideshow(props: Smooth3DSlideshowProps) {
    const {
        slides = DEFAULT_SLIDES,
        cardWidth = 557,
        cardHeight = 420,
        radius = 0,
        tilt = 7,
        sideTilt = 7,
        gap = 7,
        opacity = 65,
        transition,
        autoplay = false,
        continuous = false,
        speed = 0.28,
        paused = false,
        autoplayDirection = "rightToLeft",
        showTitle = true,
        titleFont,
        titleColor = "#ffffff",
        titlePosition,
        style,
        activeIndex,
        onActiveChange,
        onCardClick,
    } = props

    const tp = titlePosition || {}
    const corner: TitleCorner = tp.position || "bottomLeft"
    const isTop = corner === "topLeft" || corner === "topRight"
    const isRight = corner === "topRight" || corner === "bottomRight"
    const padLeft = tp.paddingLeft ?? 22
    const padRight = tp.paddingRight ?? 22
    const padTop = tp.paddingTop ?? 24
    const padBottom = tp.paddingBottom ?? 24

    const isStatic = useIsStaticRenderer()
    const list = slides && slides.length ? slides : DEFAULT_SLIDES
    const n = list.length

    const loop = true
    const [internalActive, setInternalActive] = useState(0)
    const active = typeof activeIndex === "number" ? activeIndex : internalActive

    // Continuous floating position in [0, n)
    const [continuousPos, setContinuousPos] = useState(active)
    const posRef = useRef(active)
    const targetSnapRef = useRef<number | null>(null)
    const [isHovered, setIsHovered] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
    const [reducedMotion, setReducedMotion] = useState(false)

    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
        setReducedMotion(mq.matches)
        const onChange = () => setReducedMotion(mq.matches)
        mq.addEventListener("change", onChange)
        return () => mq.removeEventListener("change", onChange)
    }, [])

    const setActive = useCallback(
        (updater: number | ((prev: number) => number)) => {
            const next =
                typeof updater === "function" ? updater(active) : updater
            const clamped = ((next % n) + n) % n
            if (typeof activeIndex !== "number") {
                setInternalActive(clamped)
            }
            onActiveChange?.(clamped)
            if (continuous) {
                targetSnapRef.current = clamped
            }
        },
        [active, activeIndex, continuous, n, onActiveChange]
    )

    // Keep internalActive and posRef synced when activeIndex changes externally
    const prevExternalRef = useRef(activeIndex)
    useEffect(() => {
        if (typeof activeIndex === "number" && activeIndex !== prevExternalRef.current) {
            prevExternalRef.current = activeIndex
            if (continuous) {
                targetSnapRef.current = ((activeIndex % n) + n) % n
            } else {
                posRef.current = activeIndex
                setContinuousPos(activeIndex)
            }
        }
    }, [activeIndex, continuous, n])

    useEffect(() => {
        if (typeof activeIndex !== "number") {
            setInternalActive((a) => Math.max(0, Math.min(n - 1, a)))
        }
    }, [n, activeIndex])

    // Continuous RAF loop
    const lastRoundedRef = useRef(active)
    useEffect(() => {
        if (isStatic || !continuous || n < 2) return

        const dir = autoplayDirection === "leftToRight" ? -1 : 1
        const isPausedNow = paused || isHovered || isFocused || reducedMotion
        let rafId = 0
        let lastTime = performance.now()

        const tick = (now: number) => {
            const dt = Math.min(0.05, (now - lastTime) / 1000)
            lastTime = now

            let nextPos = posRef.current

            if (targetSnapRef.current !== null) {
                // Shortest circular distance to target slide
                let diff = targetSnapRef.current - nextPos
                if (diff > n / 2) diff -= n
                if (diff < -n / 2) diff += n

                if (Math.abs(diff) < 0.004) {
                    nextPos = targetSnapRef.current
                    targetSnapRef.current = null
                } else {
                    nextPos = nextPos + diff * Math.min(1, dt * 8)
                }
            } else if (!isPausedNow) {
                nextPos = nextPos + dir * speed * dt
            } else {
                // When paused on hover/focus, gently settle onto nearest slide
                const nearest = Math.round(nextPos)
                let diff = nearest - nextPos
                if (Math.abs(diff) > 0.003) {
                    nextPos = nextPos + diff * Math.min(1, dt * 7)
                } else {
                    nextPos = nearest
                }
            }

            nextPos = ((nextPos % n) + n) % n
            posRef.current = nextPos
            setContinuousPos(nextPos)

            const rounded = ((Math.round(nextPos) % n) + n) % n
            if (targetSnapRef.current === null && rounded !== lastRoundedRef.current) {
                lastRoundedRef.current = rounded
                prevExternalRef.current = rounded
                if (typeof activeIndex !== "number") {
                    setInternalActive(rounded)
                }
                onActiveChange?.(rounded)
            } else if (targetSnapRef.current === null) {
                lastRoundedRef.current = rounded
            }

            rafId = window.requestAnimationFrame(tick)
        }

        rafId = window.requestAnimationFrame(tick)
        return () => window.cancelAnimationFrame(rafId)
    }, [
        isStatic,
        continuous,
        n,
        speed,
        paused,
        isHovered,
        isFocused,
        reducedMotion,
        autoplayDirection,
        activeIndex,
        onActiveChange,
    ])

    const moveDur =
        transition && typeof transition.duration === "number"
            ? transition.duration
            : 0.6
    const lockRef = useRef(false)
    const lock = useCallback(() => {
        lockRef.current = true
        window.setTimeout(
            () => {
                lockRef.current = false
            },
            Math.max(50, moveDur * 1000)
        )
    }, [moveDur])

    const step = useCallback(
        (dir: number) => {
            if (!continuous && lockRef.current) return
            if (!continuous) lock()
            setActive((a) => (((a + dir) % n) + n) % n)
        },
        [continuous, n, lock, setActive]
    )

    const handleCardClick = useCallback(
        (i: number) => {
            if (isStatic) return
            if (!continuous && lockRef.current) return
            if (!continuous) lock()

            const currentCenter = continuous
                ? ((Math.round(posRef.current) % n) + n) % n
                : active

            if (i === currentCenter) {
                if (onCardClick) {
                    onCardClick(i)
                } else {
                    setActive((a) => (a + 1) % n)
                }
            } else {
                setActive(i)
            }
        },
        [isStatic, continuous, n, lock, active, onCardClick, setActive]
    )

    // Stepped autoplay fallback when autoplay=true and continuous=false
    const delay =
        transition && typeof transition.delay === "number"
            ? transition.delay
            : 2.5
    useEffect(() => {
        if (isStatic || continuous || !autoplay || n < 2 || paused || isHovered || isFocused || reducedMotion) return
        const ms = Math.max(0.3, delay) * 1000
        const dir = autoplayDirection === "leftToRight" ? -1 : 1
        const id = window.setInterval(() => step(dir), ms)
        return () => window.clearInterval(id)
    }, [isStatic, continuous, autoplay, autoplayDirection, delay, n, paused, isHovered, isFocused, reducedMotion, step])

    const onKeyDown = useCallback(
        (e: React.KeyboardEvent) => {
            if (e.key === "ArrowRight") {
                e.preventDefault()
                step(1)
            } else if (e.key === "ArrowLeft") {
                e.preventDefault()
                step(-1)
            }
        },
        [step]
    )

    const { dur, ease } = cssTransition(transition)
    const transitionCss = continuous
        ? "none"
        : `transform ${dur}s ${ease}, opacity ${dur}s ${ease}`

    const effectiveRadius =
        (Math.max(0, Math.min(20, radius)) / 20) *
        (Math.min(cardWidth, cardHeight) / 2)
    const dim = 1 - Math.max(0, Math.min(100, opacity)) / 100

    const rootStyle: CSSProperties = {
        ...(style || {}),
        position: "relative",
        width: "100%",
        height: "100%",
        minWidth: 300,
        minHeight: Math.max(250, cardHeight + 30),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: `${PERSPECTIVE}px`,
        overflow: "hidden",
    }

    const renderPos = continuous ? continuousPos : active

    return (
        <div
            style={rootStyle}
            className="focus-visible:outline-2 focus-visible:outline-[#F4F2FF] focus-visible:rounded-[22px]"
            tabIndex={0}
            role="group"
            aria-roledescription="carousel"
            aria-label="Featured projects 3D showcase"
            onKeyDown={isStatic ? undefined : onKeyDown}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
        >
            <div
                style={{
                    position: "relative",
                    width: cardWidth,
                    height: cardHeight,
                    transformStyle: "preserve-3d",
                }}
            >
                {list.map((slide, i) => {
                    let rel = i - renderPos
                    if (loop) {
                        if (rel > n / 2) rel -= n
                        if (rel < -n / 2) rel += n
                    }
                    const ax = Math.abs(rel)
                    const visible = continuous ? ax < n / 2 - 0.05 : ax <= MAX_VISIBLE
                    const isCenter = ax < 0.35
                    const sc = Math.max(0.4, 1 - ax * SCALE_STEP)
                    const tx = rel * (gap * 30)
                    const tz = -ax * DEPTH
                    const ry = -rel * tilt
                    const rz = rel * sideTilt
                    const src = slide.image?.src || ""

                    // Smooth edge fade in continuous mode so wrapping at +-n/2 never pops
                    const cardOpacity = !visible
                        ? 0
                        : continuous
                        ? ax <= 1.7
                            ? 1
                            : Math.max(0, 1 - (ax - 1.7) / 0.65)
                        : 1

                    const cardStyle: CSSProperties = {
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: cardWidth,
                        height: cardHeight,
                        borderRadius: effectiveRadius,
                        overflow: "hidden",
                        transformStyle: "preserve-3d",
                        transformOrigin: "center center",
                        transform: `translate(-50%, -50%) translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`,
                        transition: transitionCss,
                        opacity: cardOpacity,
                        cursor: "pointer",
                        pointerEvents: visible && !isStatic && cardOpacity > 0.05 ? "auto" : "none",
                        backgroundColor: "#0a0914",
                        border: isCenter
                            ? "1px solid rgba(244, 242, 255, 0.72)"
                            : "1px solid rgba(244, 242, 255, 0.24)",
                        boxShadow: isCenter
                            ? "0 24px 60px rgba(0, 0, 0, 0.75)"
                            : "0 12px 30px rgba(0, 0, 0, 0.45)",
                        willChange: continuous ? "transform, opacity" : undefined,
                    }

                    return (
                        <div
                            key={i}
                            style={cardStyle}
                            onClick={
                                isStatic ? undefined : () => handleCardClick(i)
                            }
                            aria-label={slide.title}
                            aria-hidden={!visible}
                        >
                            {slide.monogram ? (
                                <div
                                    style={{
                                        position: "absolute",
                                        inset: 0,
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "space-between",
                                        padding: "20px 24px",
                                        backgroundColor: "#06050c",
                                        backgroundImage: `radial-gradient(ellipse 75% 70% at 50% 48%, ${
                                            slide.glowColor || "rgba(84, 83, 136, 0.35)"
                                        }, transparent 75%)`,
                                        userSelect: "none",
                                    }}
                                >
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            fontFamily: "var(--font-family-primary)",
                                            fontSize: 15,
                                            fontWeight: 700,
                                            letterSpacing: "0.08em",
                                            textTransform: "uppercase",
                                            color: "rgba(244, 242, 255, 0.78)",
                                        }}
                                    >
                                        <span>{slide.number}</span>
                                        <span>{slide.status || slide.category}</span>
                                    </div>

                                    <div
                                        style={{
                                            margin: "auto",
                                            width: "76%",
                                            height: "52%",
                                            borderRadius: "100%",
                                            border: "1px solid rgba(244, 242, 255, 0.22)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <span
                                            style={{
                                                fontFamily: "var(--font-family-primary)",
                                                fontSize: Math.max(54, Math.round(cardHeight * 0.25)),
                                                fontWeight: 800,
                                                letterSpacing: "-0.02em",
                                                lineHeight: 1,
                                                color: slide.monogramColor || "#F4F2FF",
                                            }}
                                        >
                                            {slide.monogram}
                                        </span>
                                    </div>

                                    <div style={{ height: 32 }} />
                                </div>
                            ) : src ? (
                                <img
                                    src={src}
                                    alt={slide.image?.alt || slide.title || ""}
                                    draggable={false}
                                    style={{
                                        position: "absolute",
                                        inset: 0,
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        display: "block",
                                        userSelect: "none",
                                    }}
                                />
                            ) : null}

                            {showTitle && (
                                <>
                                    <div
                                        style={{
                                            position: "absolute",
                                            inset: 0,
                                            background: isTop
                                                ? "linear-gradient(0deg, rgba(0,0,0,0) 35%, rgba(0,0,0,0.7) 100%)"
                                                : "linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(0,0,0,0.7) 100%)",
                                            pointerEvents: "none",
                                        }}
                                    />

                                    <div
                                        style={{
                                            position: "absolute",
                                            left: padLeft,
                                            right: padRight,
                                            [isTop ? "top" : "bottom"]: isTop
                                                ? padTop
                                                : padBottom,
                                            textAlign: isRight
                                                ? "right"
                                                : "left",
                                            pointerEvents: "none",
                                        }}
                                    >
                                        <span
                                            style={{
                                                color: titleColor,
                                                fontSize: 28,
                                                fontWeight: 700,
                                                lineHeight: "1.1em",
                                                letterSpacing: "-0.02em",
                                                whiteSpace: "pre-line",
                                                textShadow:
                                                    "0 2px 10px rgba(0,0,0,0.4)",
                                                ...(titleFont || {}),
                                            }}
                                        >
                                            {slide.title}
                                        </span>
                                    </div>
                                </>
                            )}

                            {/* Dim overlay */}
                            <div
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    background: "#000000",
                                    opacity: Math.min(1, ax) * dim,
                                    transition: continuous ? "none" : `opacity ${dur}s ${ease}`,
                                    pointerEvents: "none",
                                }}
                            />
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
