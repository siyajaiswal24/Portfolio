import { useState } from "react"
import { FaAward, FaExternalLinkAlt } from "react-icons/fa"
import { motion as Motion, AnimatePresence } from "framer-motion"

const certificates = [
  {
    title: "C++ Programming",
    org: "Lovely Professional University",
    date: "DEC 2025",
    tag: "PROGRAMMING",
    group: "programming",
    link: "/certificates/cpp.pdf",
  },
  {
    title: "Java Programming",
    org: "Lovely Professional University",
    date: "MAY 2025",
    tag: "PROGRAMMING",
    group: "programming",
    link: "/certificates/java.pdf",
  },
  {
    title: "Data Structures and Algorithm",
    org: "Lovely Professional University",
    date: "DEC 2024",
    tag: "ALGORITHMS",
    group: "programming",
    link: "/certificates/dsa.pdf",
  },
  {
    title: "C Language Programming",
    org: "Lovely Professional University",
    date: "MAY 2024",
    tag: "PROGRAMMING",
    group: "programming",
    link: "/certificates/c.pdf",
  },
  {
    title: "Python Programming",
    org: "Infosys Springboard",
    date: "FEB 2024",
    tag: "PROGRAMMING",
    group: "programming",
    link: "/certificates/python.pdf",
  },
  {
    title: "Cloud Computing",
    org: "NPTEL",
    date: "APR 2025",
    tag: "CLOUD",
    group: "web",
    link: "/certificates/CloudComputing.pdf",
  },
  {
    title: "Full Stack Web Development",
    org: "Cipher Schools",
    date: "JULY 2025",
    tag: "FULL STACK",
    group: "web",
    link: "/certificates/ciphersscool.pdf",
  },
  {
    title: "Hackathon",
    org: "Lovely Professional University",
    date: "FEB 2024",
    tag: "HACKATHON",
    group: "experience",
    link: "/certificates/hackathon.pdf",
  },
  {
    title: "Web Development",
    org: "InternPe",
    date: "AUG 2024",
    tag: "INTERNSHIP",
    group: "experience",
    link: "/certificates/internpe.pdf",
  },
  {
    title: "Communicator",
    org: "Younity",
    date: "NOV 2023",
    tag: "INTERNSHIP",
    group: "experience",
    link: "/certificates/internship.pdf",
  },
  {
    title: "Responsive Web Design",
    org: "freeCodeCamp",
    date: "NOV 2023",
    tag: "WEB DEV",
    group: "web",
    link: "/certificates/webdesign.pdf",
  },
  {
    title: "Digital Marketing",
    org: "Google",
    date: "DEC 2022",
    tag: "MARKETING",
    group: "experience",
    link: "/certificates/digital.pdf",
  },
  {
    title: "Microsoft Excel",
    org: "Infosys Springboard",
    date: "OCT 2023",
    tag: "EXCEL",
    group: "experience",
    link: "/certificates/excel.pdf",
  },
  {
    title: "Computational Theory: Language Principle & Finite Automata Theory",
    org: "Infosys Springboard",
    date: "AUG 2025",
    tag: "AUTOMATA",
    group: "cs",
    link: "/certificates/automata.pdf",
  },
  {
    title: "ChatGPT-4 Prompt Engineering",
    org: "Infosys Springboard",
    date: "AUG 2025",
    tag: "PROMPT ENG.",
    group: "ai",
    link: "/certificates/prompt.pdf",
  },
  {
    title: "Built Generative AI Apps",
    org: "Udemy",
    date: "DEC 2025",
    tag: "GEN AI",
    group: "ai",
    link: "/certificates/buildaicertificate.pdf",
  },
  {
    title: "Master Generative AI & Generative AI Tools",
    org: "Udemy",
    date: "AUG 2025",
    tag: "GEN AI",
    group: "ai",
    link: "/certificates/mastergenerativeai.pdf",
  },
  {
    title: "Fundamentals of Network Communication",
    org: "Coursera",
    date: "NOV 2024",
    tag: "NETWORKING",
    group: "cs",
    link: "/certificates/networkcommunication.pdf",
  },
  {
    title: "Introduction to Hardware and Operating Systems",
    org: "Coursera",
    date: "SEP 2024",
    tag: "OS & HARDWARE",
    group: "cs",
    link: "/certificates/hardware.pdf",
  },
  {
    title: "Computer Communication",
    org: "Coursera",
    date: "DEC 2024",
    tag: "NETWORKING",
    group: "cs",
    link: "/certificates/computercommunication.pdf",
  },
  {
    title: "TCP/IP and Advanced Topics",
    org: "Coursera",
    date: "DEC 2024",
    tag: "NETWORKING",
    group: "cs",
    link: "/certificates/tcp.pdf",
  },
  {
    title: "Bits And Bytes of Computer Networking",
    org: "Google",
    date: "SEP 2024",
    tag: "NETWORKING",
    group: "cs",
    link: "/certificates/bitsandbytes.pdf",
  },
  {
    title: "Packet Switching Networks and Algorithms",
    org: "Coursera",
    date: "DEC 2024",
    tag: "ALGORITHMS",
    group: "cs",
    link: "/certificates/packetswitching.pdf",
  },
  {
    title: "Peer to Peer Protocols and Local Area Networks",
    org: "Coursera",
    date: "NOV 2024",
    tag: "NETWORKING",
    group: "cs",
    link: "/certificates/peertopeer.pdf",
  },
]

const groups = [
  { id: "all", label: "All" },
  { id: "programming", label: "Programming & DSA" },
  { id: "web", label: "Web & Cloud" },
  { id: "ai", label: "Generative AI" },
  { id: "cs", label: "CS & Networking" },
  { id: "experience", label: "Internships & Events" },
]

function Certificates() {
  const [activeGroup, setActiveGroup] = useState("all")
  const [showAll, setShowAll] = useState(false)

  const filtered =
    activeGroup === "all"
      ? certificates
      : certificates.filter((c) => c.group === activeGroup)

  const visibleCertificates =
    activeGroup === "all" && !showAll ? filtered.slice(0, 6) : filtered

  return (
    <section
      id="certificates"
      className="relative py-24 sm:py-28 px-6 sm:px-10 bg-sand-25 dark:bg-espresso-900 border-y border-[#1C1714]/[0.07] dark:border-[#F5F0E8]/[0.07]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-amber-700 dark:text-amber-400 mb-3">
              05 // Credentials
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1C1714] dark:text-[#F5F0E8]">
              Verified{" "}
              <span className="font-serif italic font-normal text-4xl sm:text-[3.4rem] bg-clip-text text-transparent bg-gradient-to-r from-amber-700 via-amber-600 to-olive-600 dark:from-amber-300 dark:via-amber-400 dark:to-olive-300">
                Certifications
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#5C5349] dark:text-[#B8AEA2] max-w-md">
            {certificates.length} verified credentials spanning programming, full-stack development, AI, and core computer science.
          </p>
        </Motion.div>

        {/* Group Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {groups.map((g) => {
            const isActive = activeGroup === g.id
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  setActiveGroup(g.id)
                  setShowAll(false)
                }}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#FAF7F2] dark:text-[#14110F]"
                    : "glass-surface text-[#5C5349] dark:text-[#C9BFAF] hover:border-amber-500/50"
                }`}
              >
                {isActive && (
                  <Motion.span
                    layoutId="cert-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#1C1714] dark:bg-[#F5F0E8] shadow-sm"
                  />
                )}
                <span className="relative z-10">{g.label}</span>
              </button>
            )
          })}
        </div>

        {/* Grid */}
        <Motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visibleCertificates.map((c) => (
              <Motion.div
                key={c.title + c.date}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                whileHover={{ y: -4 }}
                className="group p-6 rounded-3xl glass-surface hover:border-amber-500/50 hover:shadow-xl hover:shadow-[#14110F]/10 dark:hover:shadow-black/30 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-gradient-to-br from-amber-600 to-amber-700 dark:from-amber-500 dark:to-amber-600 text-[#FAF7F2] dark:text-[#14110F] shadow-sm group-hover:scale-105 transition-transform">
                    <FaAward size={18} />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-olive-500/15 text-olive-700 dark:text-olive-300 border border-olive-500/25">
                    {c.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold mb-2 text-[#1C1714] dark:text-[#F5F0E8] group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors line-clamp-2">
                  {c.title}
                </h3>

                <div className="mt-auto pt-3">
                  <div className="flex items-center justify-between text-xs mb-5">
                    <span className="font-medium text-[#5C5349] dark:text-[#B8AEA2] truncate pr-2">
                      {c.org}
                    </span>
                    <span className="font-mono text-[#8A8075] shrink-0">
                      {c.date}
                    </span>
                  </div>

                  {c.link && (
                    <a
                      href={c.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#1C1714]/[0.06] dark:bg-[#F5F0E8]/[0.07] text-[#1C1714] dark:text-[#F5F0E8] hover:bg-[#1C1714] hover:text-[#FAF7F2] dark:hover:bg-amber-500 dark:hover:text-[#14110F] transition-colors duration-200 font-medium text-xs"
                    >
                      View Credential <FaExternalLinkAlt size={10} />
                    </a>
                  )}
                </div>
              </Motion.div>
            ))}
          </AnimatePresence>
        </Motion.div>

        {activeGroup === "all" && filtered.length > 6 && (
          <div className="flex justify-center mt-10">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="px-7 py-3 rounded-full text-sm font-semibold glass-surface text-[#1C1714] dark:text-[#F5F0E8] hover:border-amber-500/50 hover:-translate-y-0.5 transition-all shadow-sm"
            >
              {showAll
                ? "Show Fewer Certifications"
                : `Show All Certifications (${filtered.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default Certificates
