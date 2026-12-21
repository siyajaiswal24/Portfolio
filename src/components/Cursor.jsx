import { useEffect, useState } from "react"
import { motion as Motion, useMotionValue, useSpring } from "framer-motion"

function Cursor() {
  const [enabled] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches
  )
  const [hoveringInteractive, setHoveringInteractive] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const springX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.5 })
  const springY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.5 })

  useEffect(() => {
    if (!enabled) return

    const handleMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)

      const target = e.target.closest("a, button, input, textarea, [role='button']")
      setHoveringInteractive(Boolean(target))
    }

    window.addEventListener("mousemove", handleMove, { passive: true })
    return () => window.removeEventListener("mousemove", handleMove)
  }, [enabled, mouseX, mouseY])

  if (!enabled) return null

  return (
    <Motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform duration-150"
      animate={{
        scale: hoveringInteractive ? 1.7 : 1,
        borderColor: hoveringInteractive
          ? "rgba(217, 119, 6, 0.75)"
          : "rgba(148, 166, 120, 0.55)",
      }}
      style={{
        x: springX,
        y: springY,
        width: 24,
        height: 24,
      }}
    />
  )
}

export default Cursor
