import { TypeAnimation } from "react-type-animation"
import Lottie from "lottie-react"
import codingAnimation from "../assets/animations/coding.json"
import { motion as Motion } from "framer-motion"
import { FaArrowRight, FaDownload, FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa"
import { SiLeetcode } from "react-icons/si"

function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const socials = [
    {
      label: "GitHub",
      href: "https://github.com/siyajaiswal24",
      icon: FaGithub,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/siya-jaiswal/",
      icon: FaLinkedinIn,
    },
    {
      label: "LeetCode",
      href: "https://leetcode.com/u/xXAYqxrWje/",
      icon: SiLeetcode,
    },
    {
      label: "Email",
      href: "mailto:siyajaiswal0324@gmail.com",
      icon: FaEnvelope,
    },
  ]

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-sand-50 dark:bg-espresso-950"
    >
      {/* Subtle architectural grid with soft radial vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_55%,transparent_100%)] pointer-events-none"
      />

      {/* Soft warm atmospheric tint (understated, organic) */}
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 w-[34rem] h-[34rem] rounded-full bg-amber-500/[0.06] dark:bg-amber-500/[0.05] blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-olive-500/[0.08] dark:bg-olive-500/[0.06] blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 grid lg:grid-cols-12 items-center gap-12 lg:gap-10">
        {/* Left Copy */}
        <Motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 text-left"
        >
          {/* Status badge */}
          <Motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono tracking-wide uppercase glass-surface text-[#5C5349] dark:text-[#C9BFAF] shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-olive-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-olive-500" />
              </span>
              Open to internships &amp; creative projects
            </span>
          </Motion.div>

          {/* Script greeting */}
          <Motion.p
            variants={itemVariants}
            className="text-2xl sm:text-3xl mb-3 font-pacifico text-amber-700 dark:text-amber-400"
          >
            Hi, I&apos;m Siya
          </Motion.p>

          {/* Headline */}
          <Motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl xl:text-[4.25rem] font-extrabold leading-[1.07] tracking-tight text-[#1C1714] dark:text-[#F5F0E8] mb-6"
          >
            Crafting{" "}
            <span className="font-serif italic font-normal text-5xl sm:text-7xl xl:text-[4.75rem] bg-clip-text text-transparent bg-gradient-to-r from-amber-700 via-amber-600 to-olive-600 dark:from-amber-300 dark:via-amber-400 dark:to-olive-300 animate-gradient-x pr-1">
              Thoughtful
            </span>
            <br />
            Web Experiences.
          </Motion.h1>

          {/* Role Prompt */}
          <Motion.div variants={itemVariants} className="mb-8">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#1C1714]/[0.05] dark:bg-[#F5F0E8]/[0.05] border border-[#1C1714]/[0.09] dark:border-[#F5F0E8]/[0.09] font-mono text-sm sm:text-base text-[#3D352E] dark:text-[#E2D9CC]">
              <span className="text-amber-700 dark:text-amber-400 font-semibold">~/role</span>
              <span className="text-[#8A8075]">$</span>
              <TypeAnimation
                sequence={[
                  "Full-Stack Web Developer",
                  2000,
                  "DSA & Algorithm Enthusiast",
                  2000,
                  "4th Year BTech CSE Student",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </div>
          </Motion.div>

          <Motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-[#5C5349] dark:text-[#B8AEA2] max-w-xl mb-9 leading-relaxed"
          >
            I design and engineer clean, responsive web applications with React, Node.js, and modern tools—combining warm, thoughtful interfaces with strong algorithmic problem-solving.
          </Motion.p>

          {/* CTA Buttons */}
          <Motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3.5 mb-10">
            <button
              type="button"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base text-[#FAF7F2] bg-[#1C1714] hover:bg-amber-700 dark:bg-amber-500 dark:text-[#14110F] dark:hover:bg-amber-400 shadow-lg shadow-[#14110F]/15 dark:shadow-black/30 hover:-translate-y-0.5 transition-all duration-300"
            >
              Explore Projects
              <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="/certificates/siyafinalcv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base glass-surface text-[#1C1714] dark:text-[#F5F0E8] hover:border-amber-500/50 hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
            >
              <FaDownload className="text-xs text-amber-700 dark:text-amber-400" />
              Resume
            </a>

            <button
              type="button"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-6 py-3.5 rounded-full font-semibold text-sm sm:text-base text-[#5C5349] dark:text-[#B8AEA2] hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
            >
              Say Hello →
            </button>
          </Motion.div>

          {/* Quick Social Links */}
          <Motion.div variants={itemVariants} className="flex items-center gap-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8A8075] mr-1">
              Find me on
            </span>
            {socials.map((s) => {
              const Icon = s.icon
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  title={s.label}
                  className="w-10 h-10 rounded-full glass-surface flex items-center justify-center text-[#5C5349] dark:text-[#C9BFAF] hover:text-amber-700 dark:hover:text-amber-400 hover:border-amber-500/50 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Icon className="text-base" />
                </a>
              )
            })}
          </Motion.div>
        </Motion.div>

        {/* Right Visual Stage */}
        <Motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-[440px]">
            {/* Subtle offset studio border */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2.25rem] border border-amber-700/15 dark:border-amber-400/15 translate-x-2.5 translate-y-2.5 pointer-events-none"
            />

            {/* Warm frosted stage */}
            <div className="relative rounded-[2rem] glass-surface p-6 sm:p-8 shadow-2xl shadow-[#14110F]/10 dark:shadow-black/50 overflow-hidden">
              {/* Top window chrome */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-600/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-olive-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-400/70" />
                </div>
                <span className="text-[11px] font-mono text-[#8A8075]">
                  siya.workspace.tsx
                </span>
              </div>

              <div className="relative flex justify-center py-2">
                <Lottie
                  animationData={codingAnimation}
                  className="w-full max-w-[340px] drop-shadow-xl animate-float"
                />
              </div>

              {/* Bottom stack strip */}
              <div className="mt-4 pt-4 border-t border-[#1C1714]/[0.08] dark:border-[#F5F0E8]/[0.08] flex items-center justify-between text-xs font-mono">
                <span className="text-[#5C5349] dark:text-[#B8AEA2]">
                  Stack: <span className="text-[#1C1714] dark:text-[#F5F0E8] font-medium">MERN &amp; Tailwind</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-olive-500/15 text-olive-700 dark:text-olive-300 border border-olive-500/25">
                  150+ DSA
                </span>
              </div>
            </div>
          </div>
        </Motion.div>
      </div>

      {/* Scroll indicator */}
      <Motion.button
        type="button"
        aria-label="Scroll to About"
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="hidden sm:flex flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 text-[#8A8075] hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.25em]">Scroll</span>
        <span className="w-5 h-8 rounded-full border border-current flex justify-center p-1">
          <Motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1.5 rounded-full bg-current"
          />
        </span>
      </Motion.button>
    </section>
  )
}

export default Hero
