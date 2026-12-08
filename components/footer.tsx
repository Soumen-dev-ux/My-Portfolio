export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="px-[16px] md:px-[32px] pb-[32px] pt-[16px]">
      <div className="max-w-6xl mx-auto lucid-surface p-[28px] md:p-[40px]">
        <div className="grid md:grid-cols-3 gap-[28px] mb-[28px]">
          <div>
            <h3 className="font-display text-2xl font-extrabold uppercase tracking-wider text-[#F4F2FF] mb-[10px]">
              Soumen Pore
            </h3>
            <p className="text-[15px] leading-relaxed text-[#F4F2FF]/75">
              A full-stack developer passionate about building modern web applications, interactive visuals, and solving
              complex engineering problems.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xl font-extrabold uppercase tracking-wider text-[#F4F2FF] mb-[10px]">
              Quick Links
            </h3>
            <ul className="space-y-[8px] font-display text-[17px] font-semibold uppercase tracking-wider">
              <li>
                <a href="#home" className="text-[#F4F2FF]/75 hover:text-[#F4F2FF] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-[#F4F2FF]/75 hover:text-[#F4F2FF] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#projects" className="text-[#F4F2FF]/75 hover:text-[#F4F2FF] transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#F4F2FF]/75 hover:text-[#F4F2FF] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xl font-extrabold uppercase tracking-wider text-[#F4F2FF] mb-[10px]">
              Contact Info
            </h3>
            <div className="space-y-[8px] text-[15px] text-[#F4F2FF]/80">
              <p>
                Email:{" "}
                <a
                  href="mailto:connect.soumenpore@gmail.com"
                  className="underline decoration-[#F4F2FF8C] underline-offset-4 hover:text-[#F4F2FF]"
                >
                  connect.soumenpore@gmail.com
                </a>
              </p>
              <p>Phone: +91 7432840665</p>
              <p>Location: Kolkata, India</p>
            </div>
          </div>
        </div>

        <div className="border-t border-[#F4F2FF]/20 pt-[20px] flex flex-col sm:flex-row justify-between items-center gap-[10px] font-display text-[15px] font-semibold uppercase tracking-wider text-[#F4F2FF]/70">
          <p>&copy; {currentYear} Soumen Pore · All Rights Reserved</p>
          <p>Crafted With Coffee, Next.js &amp; Lucid Dreams ☕</p>
        </div>
      </div>
    </footer>
  )
}
