import { useState, useEffect } from "react"
import { FaMoon, FaSun, FaBars, FaTimes } from "react-icons/fa"
import { motion as Motion, AnimatePresence, useScroll, useSpring } from "framer-motion"

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "codeprofiles", label: "Profiles" },
  { id: "certificates", label: "Credentials" },
  { id: "contact", label: "Contact" },
]

function Navbar({ darkMode, setDarkMode }) {
  const [active, setActive] = useState("home")
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28)

      const sections = navLinks.map((link) => link.id)
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActive(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <>
      {/* Scroll progress hairline */}
      <Motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-600 via-amber-500 to-olive-500 origin-left z-[60]"
      />

      <Motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "pt-3 px-4 sm:px-6" : "pt-5 px-6 sm:px-10"
        }`}
      >
        <div
          className={`max-w-6xl mx-auto flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? "px-5 py-2.5 rounded-full glass-surface shadow-lg shadow-[#14110F]/10 dark:shadow-black/40"
              : "px-2 py-2 rounded-full bg-transparent"
          }`}
        >
          {/* Brand Signature */}
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-600 to-olive-600 flex items-center justify-center text-[#FAF7F2] font-mono text-xs font-semibold shadow-sm group-hover:scale-105 transition-transform">
              SJ
            </span>
            <span className="text-xl sm:text-2xl font-pacifico text-[#1C1714] dark:text-[#F5F0E8]">
              Siya Jaiswal
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-[#1C1714]/[0.05] dark:bg-[#F5F0E8]/[0.05] border border-[#1C1714]/[0.08] dark:border-[#F5F0E8]/[0.08]">
            {navLinks.map((link) => {
              const isActive = active === link.id
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(link.id)
                  }}
                  className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 ${
                    isActive
                      ? "text-[#FAF7F2] dark:text-[#14110F]"
                      : "text-[#5C5349] dark:text-[#B8AEA2] hover:text-[#1C1714] dark:hover:text-[#F5F0E8]"
                  }`}
                >
                  {isActive && (
                    <Motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#1C1714] dark:bg-[#F5F0E8] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              )
            })}
          </nav>

          {/* Actions: Theme + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <Motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle color theme"
              className="w-10 h-10 rounded-full flex items-center justify-center glass-surface text-amber-700 dark:text-amber-400 hover:border-amber-500/50 transition-colors shadow-sm"
            >
              {darkMode ? <FaSun className="text-base" /> : <FaMoon className="text-base" />}
            </Motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center glass-surface text-[#1C1714] dark:text-[#F5F0E8]"
            >
              {mobileOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <Motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mt-3 max-w-6xl mx-auto p-4 rounded-3xl glass-surface shadow-2xl"
            >
              <div className="grid grid-cols-2 gap-2">
                {navLinks.map((link) => {
                  const isActive = active === link.id
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection(link.id)
                      }}
                      className={`px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                        isActive
                          ? "bg-[#1C1714] text-[#FAF7F2] dark:bg-[#F5F0E8] dark:text-[#14110F] shadow-sm"
                          : "text-[#5C5349] dark:text-[#B8AEA2] hover:bg-[#1C1714]/5 dark:hover:bg-[#F5F0E8]/5"
                      }`}
                    >
                      {link.label}
                    </a>
                  )
                })}
              </div>
            </Motion.div>
          )}
        </AnimatePresence>
      </Motion.header>
    </>
  )
}

export default Navbar
