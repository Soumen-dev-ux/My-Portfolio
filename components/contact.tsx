"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Send } from "lucide-react"

const socialLinks = [
  { label: "GitHub", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/github.svg", link: "https://github.com/Soumen-dev-ux/" },
  { label: "LinkedIn", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/linkedin.svg", link: "https://www.linkedin.com/in/soumen-pore/" },
  { label: "X (Twitter)", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/x.svg", link: "https://x.com/SoumenPore62983" },
  { label: "Instagram", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/instagram.svg", link: "https://www.instagram.com/techie.sou_19/" },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errorMessage) setErrorMessage(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setErrorMessage(null)

    try {
      const response = await fetch("https://formspree.io/f/xzdaovra", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: "", email: "", message: "" })
        setTimeout(() => setSubmitted(false), 6000)
      } else {
        setErrorMessage("Unable to send right now. Please try again or email soumenpore0109@gmail.com directly.")
      }
    } catch {
      setErrorMessage("Network error while sending. Please email soumenpore0109@gmail.com directly.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-24 px-[16px] md:px-[32px]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="lucid-stage p-[28px] md:p-[48px] relative overflow-hidden"
        >
          <div className="absolute inset-0 dream-grid opacity-25 pointer-events-none" aria-hidden="true" />

          <div className="relative z-10">
            <span className="lucid-pill inline-block mb-[12px]">07 · Connect</span>
            <h2
              id="contact-heading"
              className="font-display text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[#F4F2FF] mb-[8px]"
            >
              Get In Touch
            </h2>
            <p className="text-[16px] text-[#F4F2FF]/85 mb-[28px] max-w-xl">
              Have a project, hackathon, or research collaboration in mind? Let&apos;s build something unforgettable.
            </p>

            {submitted && (
              <div
                role="status"
                aria-live="polite"
                className="mb-[20px] p-[16px] rounded-[22px] bg-[#000000]/55 border border-[#F4F2FF] text-[#F4F2FF] text-[15px]"
              >
                Thank you for your message! I&apos;ll get back to you soon.
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="mb-[20px] p-[16px] rounded-[22px] bg-[#000000]/70 border border-red-400 text-[#F4F2FF] text-[15px]"
              >
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-[16px]">
              <div className="grid sm:grid-cols-2 gap-[16px]">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-display text-[16px] font-bold uppercase tracking-wider text-[#F4F2FF] mb-[6px]"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                    className="lucid-input disabled:opacity-60"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-display text-[16px] font-bold uppercase tracking-wider text-[#F4F2FF] mb-[6px]"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                    className="lucid-input disabled:opacity-60"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-display text-[16px] font-bold uppercase tracking-wider text-[#F4F2FF] mb-[6px]"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  rows={5}
                  className="lucid-input resize-none disabled:opacity-60"
                  placeholder="Tell me about your project..."
                />
              </div>

              <div className="pt-[8px] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-[16px]">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="lucid-btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>{isLoading ? "Sending..." : "Send Message"}</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="flex items-center justify-center gap-[12px]">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="w-12 h-12 rounded-full flex items-center justify-center bg-[#000000]/45 border border-[#F4F2FF8C] hover:bg-[#F4F2FF] hover:border-[#F4F2FF] transition-all duration-200 group"
                    >
                      <img
                        src={social.logo}
                        alt=""
                        aria-hidden="true"
                        className="w-5 h-5 invert group-hover:invert-0 transition-all"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
