import type React from "react"
import type { Metadata } from "next"
import { Big_Shoulders, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import CustomCursor from "@/components/custom-cursor"
import SmoothScrolling from "@/components/smooth-scrolling"
import { ThemeProvider } from "@/components/theme-provider"
import ScrollProgress from "@/components/scroll-progress"
import DreamfieldBackground from "@/components/dreamfield-background"

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-big-shoulders",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Soumen Pore · Lucid Dreams · Full-Stack Developer & Creative Technologist",
  description:
    "Interactive portfolio of Soumen Pore — Full-Stack Developer, Researcher, and Creative Technologist crafting surreal, high-craft digital products.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${inter.variable} dark`}
      suppressHydrationWarning
    >
      <body className="antialiased bg-[#000000] text-[#F4F2FF] selection:bg-[#545388] selection:text-[#F4F2FF]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#F4F2FF] focus:text-[#000000] focus:font-display focus:font-extrabold focus:uppercase"
        >
          Skip to main content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SmoothScrolling>
            <DreamfieldBackground />
            <ScrollProgress />
            <CustomCursor />
            {children}
            <Analytics />
          </SmoothScrolling>
        </ThemeProvider>
      </body>
    </html>
  )
}
