import { useState } from "react"
import { FaGithub, FaExternalLinkAlt, FaCodeBranch } from "react-icons/fa"
import { motion as Motion, AnimatePresence } from "framer-motion"

const projects = [
  {
    title: "Rentora",
    category: "fullstack",
    tag: "Rental Marketplace",
    description:
      "A peer-to-peer rental marketplace where users can list, discover and rent products with role-based dashboards, booking management and availability tracking.",
    image: "/images/rentora.png",
    tech: ["Python", "Django", "SQLite", "Bootstrap", "JavaScript"],
    github: "",
    live: "",
  },
  {
    title: "CineMatch",
    category: "fullstack",
    tag: "AI & Analytics",
    description:
      "An intelligent movie recommendation and rating prediction platform featuring 1,680+ movies, personalized suggestions, predictive analytics and dynamic watchlists.",
    image: "/images/cinematch.png",
    tech: ["React", "Python", "MongoDB", "pymongo", "Tailwind CSS", "TMDB API"],
    github: "",
    live: "",
  },
  {
    title: "AlphaLens",
    category: "fullstack",
    tag: "AI & Data",
    description:
      "An advanced AI-powered platform for data visualization, debugging, and deep insights.",
    image: "/images/alphalens.png",
    tech: ["React", "Node.js", "Express", "Tailwind"],
    github: "https://github.com/siyajaiswal24/Alphalens",
    live: "https://alphalens-seven.vercel.app/",
  },
  {
    title: "Planora",
    category: "fullstack",
    tag: "Travel Tech",
    description:
      "A modern itinerary planner that generates personalized travel plans based on user preferences and destination insights.",
    image: "/images/planora.png",
    tech: ["React", "Node.js", "Express", "APIs"],
    github: "https://github.com/siyajaiswal24/Planora",
    live: "https://travelplanora.vercel.app",
  },
  {
    title: "TradThrift",
    category: "fullstack",
    tag: "E-Commerce",
    description:
      "A modern thrift store platform where users can buy, sell and rent outfits. Includes outfit planner chatbot and reward-based games.",
    image: "/images/trad.png",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    github: "",
    live: "",
  },
  {
    title: "Budget Planner",
    category: "fullstack",
    tag: "FinTech",
    description:
      "A budgeting platform where users can track income and expenses, manage savings and organize finances easily.",
    image: "/images/budgetplanner.png",
    tech: ["PHP", "HTML", "JavaScript", "CSS", "SQL"],
    github: "https://github.com/siyajaiswal24/Budget-Planner",
    live: "https://siyaa-budget.infinityfreeapp.com/",
  },
  {
    title: "Blog Website",
    category: "fullstack",
    tag: "CMS",
    description:
      "A responsive blogging platform where users can read and publish posts with authentication and database storage.",
    image: "/images/blog.png",
    tech: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/siyajaiswal24/Blogwebsite",
    live: "",
  },
  {
    title: "Portfolio Website",
    category: "frontend",
    tag: "Personal",
    description:
      "My personal developer portfolio showcasing my projects, skills and coding profiles.",
    image: "/images/portfolio.png",
    tech: ["React", "Tailwind", "JavaScript"],
    github: "https://github.com/siyajaiswal24/Portfolio",
    live: "https://portfolio-git-main-siyajaiswal24s-projects.vercel.app/",
  },
  {
    title: "Forest Conservation",
    category: "frontend",
    tag: "Awareness",
    description:
      "A website created to spread awareness about wildlife and forest conservation.",
    image: "/images/wildlife.png",
    tech: ["Web Design", "Visual Storytelling"],
    github: "",
    live: "https://forestconservation.my.canva.site/wildlife",
  },
  {
    title: "Todo App",
    category: "frontend",
    tag: "Productivity",
    description:
      "A simple task manager where users can add, update and delete daily tasks.",
    image: "/images/todo.png",
    tech: ["React", "JavaScript", "CSS"],
    github: "https://github.com/siyajaiswal24/Todo-App",
    live: "",
  },
]

const filters = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full Stack" },
  { id: "frontend", label: "Frontend & Web" },
]

function Projects() {
  const [activeFilter, setActiveFilter] = useState("all")

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter)

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-28 px-6 sm:px-10 bg-sand-25 dark:bg-espresso-900 border-y border-[#1C1714]/[0.07] dark:border-[#F5F0E8]/[0.07] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-amber-700 dark:text-amber-400 mb-3">
              03 // Selected Work
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1C1714] dark:text-[#F5F0E8]">
              Featured{" "}
              <span className="font-serif italic font-normal text-4xl sm:text-[3.4rem] bg-clip-text text-transparent bg-gradient-to-r from-amber-700 via-amber-600 to-olive-600 dark:from-amber-300 dark:via-amber-400 dark:to-olive-300">
                Projects
              </span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#FAF7F2] dark:text-[#14110F]"
                      : "glass-surface text-[#5C5349] dark:text-[#C9BFAF] hover:border-amber-500/50"
                  }`}
                >
                  {isActive && (
                    <Motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#1C1714] dark:bg-[#F5F0E8] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              )
            })}
          </div>
        </Motion.div>

        {/* Project Grid */}
        <Motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <Motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6 }}
                className="group rounded-3xl glass-surface overflow-hidden flex flex-col hover:border-amber-500/50 hover:shadow-2xl hover:shadow-[#14110F]/10 dark:hover:shadow-black/40 transition-all duration-300"
              >
                {/* Preview Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-espresso-950/10 dark:bg-black/30">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/80 via-espresso-950/10 to-transparent opacity-80" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-espresso-950/75 backdrop-blur-md text-[#F5F0E8] border border-[#F5F0E8]/15">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-espresso-950/75 backdrop-blur-md text-amber-300 border border-[#F5F0E8]/15">
                      {project.tag}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-[#1C1714] dark:text-[#F5F0E8] group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors mb-2">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[#5C5349] dark:text-[#B8AEA2] leading-relaxed mb-5 flex-grow">
                    {project.description}
                  </p>

                  {/* Tech Pills */}
                  {project.tech.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-[#1C1714]/[0.05] dark:bg-[#F5F0E8]/[0.06] text-[#3D352E] dark:text-[#D9D0C3] border border-[#1C1714]/[0.07] dark:border-[#F5F0E8]/[0.08]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center gap-2.5 pt-4 border-t border-[#1C1714]/[0.07] dark:border-[#F5F0E8]/[0.07]">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#1C1714]/[0.06] dark:bg-[#F5F0E8]/[0.07] text-[#1C1714] dark:text-[#F5F0E8] hover:bg-[#1C1714] hover:text-[#FAF7F2] dark:hover:bg-[#F5F0E8] dark:hover:text-[#14110F] transition-colors"
                      >
                        <FaGithub className="text-sm" />
                        Code
                      </a>
                    )}

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#FAF7F2] bg-amber-700 hover:bg-amber-600 dark:bg-amber-500 dark:text-[#14110F] dark:hover:bg-amber-400 shadow-sm transition-colors"
                      >
                        <FaExternalLinkAlt className="text-[11px]" />
                        Live Demo
                      </a>
                    )}

                    {!project.github && !project.live && (
                      <span className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono text-[#8A8075] bg-[#1C1714]/[0.04] dark:bg-[#F5F0E8]/[0.04] border border-dashed border-[#1C1714]/15 dark:border-[#F5F0E8]/15">
                        <FaCodeBranch className="text-amber-600 dark:text-amber-400" />
                        In Active Development
                      </span>
                    )}
                  </div>
                </div>
              </Motion.article>
            ))}
          </AnimatePresence>
        </Motion.div>
      </div>
    </section>
  )
}

export default Projects
