import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6"
import { SiLeetcode, SiGeeksforgeeks } from "react-icons/si"
import { motion as Motion } from "framer-motion"

const profiles = [
  {
    name: "GitHub",
    username: "@siyajaiswal24",
    description: "Explore my open-source projects, full-stack builds, and commit history.",
    icon: FaGithub,
    gradient: "from-stone-700 to-stone-900",
    link: "https://github.com/siyajaiswal24",
    stats: [
      { label: "Repos", value: "10+" },
      { label: "Commits", value: "200+" },
      { label: "Top Lang", value: "Java" },
    ],
  },
  {
    name: "LeetCode",
    username: "@SiyaJaiswal",
    description: "Solving algorithmic problems daily to sharpen data structures and intuition.",
    icon: SiLeetcode,
    gradient: "from-amber-600 to-orange-600",
    link: "https://leetcode.com/u/xXAYqxrWje/",
    stats: [
      { label: "Solved", value: "150+" },
      { label: "Focus", value: "DSA" },
      { label: "Practice", value: "Daily" },
    ],
  },
  {
    name: "GeeksforGeeks",
    username: "@SiyaJaiswal",
    description: "Practicing CS fundamentals, core subjects, and technical interview prep.",
    icon: SiGeeksforgeeks,
    gradient: "from-olive-600 to-olive-700",
    link: "https://www.geeksforgeeks.org/profile/siyajais56fx?tab=activity",
    stats: [
      { label: "Status", value: "Active" },
      { label: "Focus", value: "CS Core" },
      { label: "Topics", value: "OS/DBMS" },
    ],
  },
]

function CodingProfiles() {
  return (
    <section
      id="codeprofiles"
      className="relative py-24 sm:py-28 px-6 sm:px-10 bg-sand-50 dark:bg-espresso-950 overflow-hidden"
    >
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
              04 // Problem Solving
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1C1714] dark:text-[#F5F0E8]">
              Coding{" "}
              <span className="font-serif italic font-normal text-4xl sm:text-[3.4rem] bg-clip-text text-transparent bg-gradient-to-r from-amber-700 via-amber-600 to-olive-600 dark:from-amber-300 dark:via-amber-400 dark:to-olive-300">
                Profiles
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#5C5349] dark:text-[#B8AEA2] max-w-md">
            Consistent practice across competitive programming platforms and open-source repositories.
          </p>
        </Motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {profiles.map((p, i) => {
            const Icon = p.icon
            return (
              <Motion.a
                key={p.name}
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col p-7 rounded-3xl glass-surface hover:border-amber-500/50 hover:shadow-2xl hover:shadow-[#14110F]/10 dark:hover:shadow-black/40 transition-all duration-300 overflow-hidden"
              >
                {/* Top accent bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${p.gradient} opacity-80 group-hover:opacity-100 transition-opacity`}
                />

                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${p.gradient} text-[#FAF7F2] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}
                    >
                      <Icon className="text-xl" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#1C1714] dark:text-[#F5F0E8] group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                        {p.name}
                      </h3>
                      <p className="text-xs font-mono text-[#8A8075]">
                        {p.username}
                      </p>
                    </div>
                  </div>

                  <span className="w-8 h-8 rounded-full bg-[#1C1714]/[0.05] dark:bg-[#F5F0E8]/[0.06] flex items-center justify-center text-[#5C5349] dark:text-[#C9BFAF] group-hover:bg-amber-600 group-hover:text-[#FAF7F2] transition-colors">
                    <FaArrowUpRightFromSquare className="text-xs" />
                  </span>
                </div>

                <p className="text-sm text-[#5C5349] dark:text-[#B8AEA2] leading-relaxed mb-6 flex-grow">
                  {p.description}
                </p>

                {/* Stats Mini Grid */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#1C1714]/[0.07] dark:border-[#F5F0E8]/[0.07]">
                  {p.stats.map((s) => (
                    <div
                      key={s.label}
                      className="p-2.5 rounded-xl bg-[#1C1714]/[0.04] dark:bg-[#F5F0E8]/[0.04] text-center"
                    >
                      <p className="text-sm font-bold text-[#1C1714] dark:text-[#F5F0E8]">
                        {s.value}
                      </p>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#8A8075] mt-0.5">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </Motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CodingProfiles
