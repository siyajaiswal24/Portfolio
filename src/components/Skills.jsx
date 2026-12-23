import { useState } from "react"
import { motion as Motion, AnimatePresence } from "framer-motion"

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaJava,
  FaBootstrap,
  FaLaravel,
} from "react-icons/fa"

import {
  SiCplusplus,
  SiC,
  SiPython,
  SiPhp,
  SiMongodb,
  SiMysql,
  SiTailwindcss,
  SiVercel,
  SiPostman,
  SiRender,
  SiExpress,
  SiDjango,
  SiSqlite,
} from "react-icons/si"

import { VscVscode } from "react-icons/vsc"

const skillsData = [
  { name: "C", icon: SiC, category: "languages", color: "text-sky-600 dark:text-sky-400" },
  { name: "C++", icon: SiCplusplus, category: "languages", color: "text-blue-600 dark:text-blue-400" },
  { name: "Java", icon: FaJava, category: "languages", color: "text-orange-600 dark:text-orange-400" },
  { name: "Python", icon: SiPython, category: "languages", color: "text-amber-500" },
  { name: "JavaScript", icon: FaJs, category: "languages", color: "text-amber-500 dark:text-yellow-400" },

  { name: "React", icon: FaReact, category: "frontend", color: "text-cyan-600 dark:text-cyan-400" },
  { name: "Tailwind CSS", icon: SiTailwindcss, category: "frontend", color: "text-teal-600 dark:text-teal-400" },
  { name: "HTML5", icon: FaHtml5, category: "frontend", color: "text-orange-600 dark:text-orange-400" },
  { name: "CSS3", icon: FaCss3Alt, category: "frontend", color: "text-blue-600 dark:text-blue-400" },
  { name: "Bootstrap", icon: FaBootstrap, category: "frontend", color: "text-amber-700 dark:text-amber-400" },

  { name: "Node.js", icon: FaNodeJs, category: "backend", color: "text-olive-600 dark:text-olive-400" },
  { name: "Express.js", icon: SiExpress, category: "backend", color: "text-[#1C1714] dark:text-[#F5F0E8]" },
  { name: "PHP", icon: SiPhp, category: "backend", color: "text-stone-600 dark:text-stone-300" },
  { name: "Laravel", icon: FaLaravel, category: "backend", color: "text-rose-600 dark:text-rose-400" },
  { name: "Django", icon: SiDjango, category: "backend", color: "text-emerald-700 dark:text-emerald-400" },

  { name: "MongoDB", icon: SiMongodb, category: "database", color: "text-emerald-600 dark:text-emerald-400" },
  { name: "SQL / MySQL", icon: SiMysql, category: "database", color: "text-sky-600 dark:text-sky-400" },
  { name: "SQLite", icon: SiSqlite, category: "database", color: "text-sky-600 dark:text-sky-400" },
  { name: "DBMS", icon: FaDatabase, category: "database", color: "text-amber-700 dark:text-amber-400" },

  { name: "Git", icon: FaGitAlt, category: "tools", color: "text-orange-600 dark:text-orange-400" },
  { name: "GitHub", icon: FaGithub, category: "tools", color: "text-[#1C1714] dark:text-[#F5F0E8]" },
  { name: "VS Code", icon: VscVscode, category: "tools", color: "text-blue-600 dark:text-blue-400" },
  { name: "Vercel", icon: SiVercel, category: "tools", color: "text-[#1C1714] dark:text-[#F5F0E8]" },
  { name: "Render", icon: SiRender, category: "tools", color: "text-olive-600 dark:text-olive-400" },
  { name: "Postman", icon: SiPostman, category: "tools", color: "text-orange-600 dark:text-orange-400" },
]

const categories = [
  { id: "all", label: "All" },
  { id: "languages", label: "Languages" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
  { id: "tools", label: "Tools" },
]

function Skills() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredSkills =
    activeCategory === "all"
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory)

  const getCount = (id) =>
    id === "all"
      ? skillsData.length
      : skillsData.filter((s) => s.category === id).length

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-28 px-6 sm:px-10 bg-sand-50 dark:bg-espresso-950 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-dot-pattern opacity-60 pointer-events-none"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-amber-700 dark:text-amber-400 mb-3">
              02 // Tech Stack
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1C1714] dark:text-[#F5F0E8]">
              Skills &amp;{" "}
              <span className="font-serif italic font-normal text-4xl sm:text-[3.4rem] bg-clip-text text-transparent bg-gradient-to-r from-amber-700 via-amber-600 to-olive-600 dark:from-amber-300 dark:via-amber-400 dark:to-olive-300">
                Expertise
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#5C5349] dark:text-[#B8AEA2] max-w-md">
            Languages, frameworks, databases, and developer tooling I use to take ideas from prototype to production.
          </p>
        </Motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#FAF7F2] dark:text-[#14110F]"
                    : "glass-surface text-[#5C5349] dark:text-[#C9BFAF] hover:border-amber-500/50"
                }`}
              >
                {isActive && (
                  <Motion.span
                    layoutId="active-skill-tab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#1C1714] dark:bg-[#F5F0E8] shadow-sm"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {cat.label}
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-[#FAF7F2]/15 dark:bg-[#14110F]/15"
                        : "bg-[#1C1714]/[0.06] dark:bg-[#F5F0E8]/[0.08] text-[#8A8075]"
                    }`}
                  >
                    {getCount(cat.id)}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Skills Grid */}
        <Motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const Icon = skill.icon
              return (
                <Motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.22 }}
                  whileHover={{ y: -4 }}
                  className="group relative p-5 rounded-2xl glass-surface hover:border-amber-500/50 hover:shadow-xl hover:shadow-[#14110F]/10 dark:hover:shadow-black/30 transition-all duration-300 flex flex-col items-center text-center gap-3 overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="w-12 h-12 rounded-xl bg-[#1C1714]/[0.04] dark:bg-[#F5F0E8]/[0.05] border border-[#1C1714]/[0.06] dark:border-[#F5F0E8]/[0.08] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon size={26} className={skill.color} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-[#1C1714] dark:text-[#F5F0E8]">
                      {skill.name}
                    </p>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#8A8075] mt-0.5">
                      {skill.category}
                    </p>
                  </div>
                </Motion.div>
              )
            })}
          </AnimatePresence>
        </Motion.div>
      </div>
    </section>
  )
}

export default Skills
