import { FaGithub, FaLinkedinIn, FaEnvelope, FaArrowUp } from "react-icons/fa"
import { SiLeetcode } from "react-icons/si"

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative py-12 px-6 sm:px-10 bg-sand-25 dark:bg-espresso-900 border-t border-[#1C1714]/[0.07] dark:border-[#F5F0E8]/[0.07]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-pacifico text-xl text-[#1C1714] dark:text-[#F5F0E8] mb-1">
            Siya Jaiswal
          </p>
          <p className="text-xs font-mono text-[#8A8075]">
            © {new Date().getFullYear()} • Designed &amp; built with React &amp; Tailwind
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/siyajaiswal24"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-full glass-surface flex items-center justify-center text-[#5C5349] dark:text-[#C9BFAF] hover:text-amber-700 dark:hover:text-amber-400 hover:border-amber-500/50 transition-colors"
          >
            <FaGithub className="text-sm" />
          </a>
          <a
            href="https://www.linkedin.com/in/siya-jaiswal/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-full glass-surface flex items-center justify-center text-[#5C5349] dark:text-[#C9BFAF] hover:text-amber-700 dark:hover:text-amber-400 hover:border-amber-500/50 transition-colors"
          >
            <FaLinkedinIn className="text-sm" />
          </a>
          <a
            href="https://leetcode.com/u/xXAYqxrWje/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="w-9 h-9 rounded-full glass-surface flex items-center justify-center text-[#5C5349] dark:text-[#C9BFAF] hover:text-amber-700 dark:hover:text-amber-400 hover:border-amber-500/50 transition-colors"
          >
            <SiLeetcode className="text-sm" />
          </a>
          <a
            href="mailto:siyajaiswal0324@gmail.com"
            aria-label="Email"
            className="w-9 h-9 rounded-full glass-surface flex items-center justify-center text-[#5C5349] dark:text-[#C9BFAF] hover:text-amber-700 dark:hover:text-amber-400 hover:border-amber-500/50 transition-colors"
          >
            <FaEnvelope className="text-sm" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass-surface text-xs font-mono text-[#5C5349] dark:text-[#C9BFAF] hover:text-amber-700 dark:hover:text-amber-400 hover:border-amber-500/50 transition-colors"
          >
            Top <FaArrowUp className="text-[10px]" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
