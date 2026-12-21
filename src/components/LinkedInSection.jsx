import { motion as Motion } from "framer-motion"
import { FaLinkedinIn, FaArrowRight } from "react-icons/fa"

const linkedinStats = [
  { value: "1k+", label: "Connections" },
  { value: "20+", label: "Certifications" },
  { value: "50+", label: "Verified Skills" },
]

function LinkedInSection() {
  return (
    <section className="px-6 sm:px-10 pb-24 bg-sand-50 dark:bg-espresso-950">
      <div className="max-w-6xl mx-auto">
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[2.25rem] p-[1px] bg-gradient-to-r from-amber-600/35 via-[#1C1714]/15 to-olive-500/35 dark:from-amber-400/25 dark:via-[#F5F0E8]/10 dark:to-olive-400/25 shadow-xl shadow-[#14110F]/10 dark:shadow-black/50"
        >
          <div className="relative rounded-[2.2rem] p-8 sm:p-12 lg:p-14 bg-sand-25 dark:bg-espresso-900 overflow-hidden">
            <div className="relative z-10 grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 text-center lg:text-left">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/25 mb-4">
                  <FaLinkedinIn />
                  Professional Network
                </span>

                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1C1714] dark:text-[#F5F0E8] mb-3">
                  Let&apos;s connect on{" "}
                  <span className="font-serif italic font-normal text-4xl sm:text-[2.75rem] bg-clip-text text-transparent bg-gradient-to-r from-amber-700 to-olive-600 dark:from-amber-300 dark:to-olive-300">
                    LinkedIn
                  </span>
                </h2>

                <p className="text-sm sm:text-base text-[#5C5349] dark:text-[#B8AEA2] mb-7 leading-relaxed">
                  Following tech trends, sharing milestones, and connecting with engineers, mentors, and builders across the industry.
                </p>

                <a
                  href="https://www.linkedin.com/in/siya-jaiswal/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-[#FAF7F2] bg-[#1C1714] hover:bg-amber-700 dark:bg-amber-500 dark:text-[#14110F] dark:hover:bg-amber-400 shadow-md hover:-translate-y-0.5 transition-all"
                >
                  Connect with me
                  <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              <div className="lg:col-span-7 grid grid-cols-3 gap-3 sm:gap-5">
                {linkedinStats.map((stat) => (
                  <a
                    key={stat.label}
                    href="https://www.linkedin.com/in/siya-jaiswal/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-5 sm:p-7 rounded-2xl glass-surface hover:border-amber-500/50 text-center flex flex-col justify-center transition-all duration-300 hover:-translate-y-1"
                  >
                    <span className="text-2xl sm:text-4xl font-extrabold text-amber-700 dark:text-amber-400 group-hover:scale-105 transition-transform">
                      {stat.value}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#5C5349] dark:text-[#B8AEA2] mt-1.5">
                      {stat.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  )
}

export default LinkedInSection
