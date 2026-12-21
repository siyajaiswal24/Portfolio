import { useState } from "react"
import { motion as Motion } from "framer-motion"
import {
  FaGraduationCap,
  FaLaptopCode,
  FaLayerGroup,
  FaBrain,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCheck,
  FaRegCopy,
} from "react-icons/fa"

const highlights = [
  {
    icon: FaGraduationCap,
    label: "Education",
    value: "4th Year BTech CSE",
    accent: "bg-amber-600 dark:bg-amber-500",
  },
  {
    icon: FaLaptopCode,
    label: "Primary Focus",
    value: "Modern Web Development",
    accent: "bg-olive-600 dark:bg-olive-500",
  },
  {
    icon: FaLayerGroup,
    label: "Experience",
    value: "Full-Stack Projects",
    accent: "bg-[#1C1714] dark:bg-amber-700",
  },
  {
    icon: FaBrain,
    label: "Core Strength",
    value: "DSA & Problem Solving",
    accent: "bg-olive-700 dark:bg-olive-600",
  },
]

function About() {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard?.writeText("siyajaiswal0324@gmail.com")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      id="about"
      className="relative py-24 sm:py-28 px-6 sm:px-10 bg-sand-25 dark:bg-espresso-900 border-y border-[#1C1714]/[0.07] dark:border-[#F5F0E8]/[0.07] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        {/* Left Side: Narrative & Bento Info */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-amber-700 dark:text-amber-400 mb-3">
            01 // About Me
          </p>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1C1714] dark:text-[#F5F0E8] mb-6">
            Building{" "}
            <span className="font-serif italic font-normal text-4xl sm:text-[3.4rem] bg-clip-text text-transparent bg-gradient-to-r from-amber-700 via-amber-600 to-olive-600 dark:from-amber-300 dark:via-amber-400 dark:to-olive-300">
              intentional
            </span>{" "}
            software with craft.
          </h2>

          <p className="text-base sm:text-lg text-[#5C5349] dark:text-[#C9BFAF] leading-relaxed mb-8">
            I am <span className="font-semibold text-[#1C1714] dark:text-[#F5F0E8]">Siya Jaiswal</span>, a 4th year BTech student passionate about crafting modern web applications and tackling algorithmic challenges with Data Structures &amp; Algorithms. I love turning creative ideas into reliable, real-world products using React, Node.js, and modern development tooling.
          </p>

          {/* Bento Highlight Grid */}
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {highlights.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="group p-5 rounded-2xl glass-surface hover:border-amber-500/45 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl ${item.accent} text-[#FAF7F2] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform`}
                    >
                      <Icon className="text-base" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#8A8075] mb-1">
                        {item.label}
                      </p>
                      <p className="font-semibold text-[#1C1714] dark:text-[#F5F0E8] text-sm sm:text-base">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Quick Contact Chips */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={copyEmail}
              className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-xl glass-surface hover:border-amber-500/50 transition-all text-left"
              title="Click to copy email"
            >
              <span className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                <FaEnvelope className="text-sm" />
              </span>
              <span className="text-sm font-medium text-[#1C1714] dark:text-[#E2D9CC]">
                siyajaiswal0324@gmail.com
              </span>
              <span className="text-xs text-[#8A8075] group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors pl-1">
                {copied ? <FaCheck className="text-olive-500" /> : <FaRegCopy />}
              </span>
            </button>

            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl glass-surface">
              <span className="w-8 h-8 rounded-lg bg-olive-500/15 text-olive-700 dark:text-olive-300 flex items-center justify-center">
                <FaMapMarkerAlt className="text-sm" />
              </span>
              <span className="text-sm font-medium text-[#1C1714] dark:text-[#E2D9CC]">
                Phagwara, Punjab
              </span>
            </div>
          </div>
        </Motion.div>

        {/* Right Side: Editorial Framed Portrait */}
        <Motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative group w-full max-w-[360px]">
            {/* Offset architectural border */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] border border-amber-700/25 dark:border-amber-400/20 translate-x-3 translate-y-3 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500 pointer-events-none"
            />

            <div className="relative rounded-[1.75rem] overflow-hidden glass-surface p-2 shadow-2xl shadow-[#14110F]/15 dark:shadow-black/50">
              <div className="relative rounded-[1.35rem] overflow-hidden aspect-[4/5]">
                <img
                  src="/images/siya.jpg"
                  alt="Siya Jaiswal"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/85 via-transparent to-transparent" />

                {/* Floating Caption Inside Frame */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-espresso-950/75 backdrop-blur-md border border-[#F5F0E8]/15 flex items-center justify-between text-[#F5F0E8]">
                  <div>
                    <p className="text-sm font-bold leading-tight">Siya Jaiswal</p>
                    <p className="text-[11px] font-mono text-amber-300">Developer • Problem Solver</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#F5F0E8]/10 border border-[#F5F0E8]/15">
                    BTech &apos;27
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  )
}

export default About
