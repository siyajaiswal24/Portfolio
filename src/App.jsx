import { useState, useEffect } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import CodingProfiles from "./components/CodingProfiles"
import LinkedInSection from "./components/LinkedInSection"
import Certificates from "./components/Certificates"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Cursor from "./components/Cursor"

function App() {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  return (
    <div className="relative min-h-screen bg-sand-50 dark:bg-espresso-950 text-[#1C1714] dark:text-[#F5F0E8] transition-colors duration-300 selection:bg-amber-500/25">
      <Cursor />
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CodingProfiles />
        <LinkedInSection />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
