import { useState } from "react"
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCheck,
  FaRegCopy,
} from "react-icons/fa"
import { motion as Motion } from "framer-motion"

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("siyajaiswal0324@gmail.com")
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return
    }
    setSubmitted(true)
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`)
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )
    window.open(
      `mailto:siyajaiswal0324@gmail.com?subject=${subject}&body=${body}`,
      "_blank",
      "noopener,noreferrer"
    )
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-28 px-6 sm:px-10 bg-sand-50 dark:bg-espresso-950 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-amber-700 dark:text-amber-400 mb-3">
            06 // Get In Touch
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1C1714] dark:text-[#F5F0E8] mb-4">
            Let&apos;s build something{" "}
            <span className="font-serif italic font-normal text-4xl sm:text-[3.4rem] bg-clip-text text-transparent bg-gradient-to-r from-amber-700 via-amber-600 to-olive-600 dark:from-amber-300 dark:via-amber-400 dark:to-olive-300">
              memorable
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#5C5349] dark:text-[#B8AEA2]">
            Have an internship opportunity, project idea, or just want to say hi? My inbox is always open.
          </p>
        </Motion.div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Side Info */}
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full text-left group flex items-center justify-between gap-4 p-5 rounded-2xl glass-surface hover:border-amber-500/50 transition-all"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-amber-600 dark:bg-amber-500 text-[#FAF7F2] dark:text-[#14110F] flex items-center justify-center text-lg shrink-0 shadow-sm">
                  <FaEnvelope />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#8A8075] mb-0.5">
                    Email
                  </p>
                  <p className="font-semibold text-sm sm:text-base text-[#1C1714] dark:text-[#F5F0E8] truncate">
                    siyajaiswal0324@gmail.com
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono text-[#8A8075] group-hover:text-amber-600 dark:group-hover:text-amber-400 shrink-0 flex items-center gap-1.5">
                {copiedEmail ? (
                  <>
                    <FaCheck className="text-olive-500" />
                    <span className="text-olive-600 dark:text-olive-400">Copied</span>
                  </>
                ) : (
                  <FaRegCopy />
                )}
              </span>
            </button>

            <div className="flex items-center gap-4 p-5 rounded-2xl glass-surface">
              <div className="w-12 h-12 rounded-xl bg-olive-600 dark:bg-olive-500 text-[#FAF7F2] dark:text-[#14110F] flex items-center justify-center text-lg shrink-0 shadow-sm">
                <FaPhone />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#8A8075] mb-0.5">
                  Phone
                </p>
                <p className="font-semibold text-sm sm:text-base text-[#1C1714] dark:text-[#F5F0E8]">
                  +91 9431 954 XXX
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-5 rounded-2xl glass-surface">
              <div className="w-12 h-12 rounded-xl bg-[#1C1714] dark:bg-amber-700 text-[#FAF7F2] flex items-center justify-center text-lg shrink-0 shadow-sm">
                <FaMapMarkerAlt />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#8A8075] mb-0.5">
                  Location
                </p>
                <p className="font-semibold text-sm sm:text-base text-[#1C1714] dark:text-[#F5F0E8]">
                  Phagwara, Punjab, India
                </p>
              </div>
            </div>
          </Motion.div>

          {/* Right Side Form */}
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="p-7 sm:p-9 rounded-3xl glass-surface shadow-xl shadow-[#14110F]/5 dark:shadow-black/40 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-[#8A8075]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#1C1714]/[0.04] dark:bg-[#F5F0E8]/[0.04] border border-[#1C1714]/10 dark:border-[#F5F0E8]/10 focus:border-amber-600 dark:focus:border-amber-400 text-[#1C1714] dark:text-[#F5F0E8] outline-none transition-colors placeholder:text-[#8A8075] text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-[#8A8075]">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#1C1714]/[0.04] dark:bg-[#F5F0E8]/[0.04] border border-[#1C1714]/10 dark:border-[#F5F0E8]/10 focus:border-amber-600 dark:focus:border-amber-400 text-[#1C1714] dark:text-[#F5F0E8] outline-none transition-colors placeholder:text-[#8A8075] text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-[#8A8075]">
                  Message
                </label>
                <textarea
                  rows="5"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full px-4 py-3.5 rounded-xl bg-[#1C1714]/[0.04] dark:bg-[#F5F0E8]/[0.04] border border-[#1C1714]/10 dark:border-[#F5F0E8]/10 focus:border-amber-600 dark:focus:border-amber-400 text-[#1C1714] dark:text-[#F5F0E8] outline-none transition-colors placeholder:text-[#8A8075] text-sm resize-none"
                />
              </div>

              {submitted && (
                <div className="p-3.5 rounded-xl bg-olive-500/15 border border-olive-500/30 text-olive-700 dark:text-olive-300 text-xs sm:text-sm font-medium flex items-center gap-2">
                  <FaCheck />
                  Opening your email client to deliver the message—or copy siyajaiswal0324@gmail.com directly!
                </div>
              )}

              <Motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                className="w-full py-4 rounded-xl text-sm sm:text-base font-semibold text-[#FAF7F2] bg-[#1C1714] hover:bg-amber-700 dark:bg-amber-500 dark:text-[#14110F] dark:hover:bg-amber-400 shadow-lg shadow-[#14110F]/15 dark:shadow-black/30 transition-all inline-flex items-center justify-center gap-2.5"
              >
                <FaPaperPlane className="text-xs" />
                Send Message
              </Motion.button>
            </form>
          </Motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
