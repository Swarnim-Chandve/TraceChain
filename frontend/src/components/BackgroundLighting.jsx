import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'

export default function BackgroundLighting() {
  // Mouse spotlight tracking
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 30, stiffness: 150 }
  const mouseXSpring = useSpring(mouseX, springConfig)
  const mouseYSpring = useSpring(mouseY, springConfig)

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      {/* FIXED Background - Always visible */}
      <div className="fixed inset-0 z-0 bg-[#070B14]" />

      {/* Mouse Spotlight Effect */}
      <motion.div
        className="fixed top-0 left-0 w-[420px] h-[420px] pointer-events-none z-5"
        style={{
          x: mouseXSpring,
          y: mouseYSpring,
          translateX: '-50%',
          translateY: '-50%'
        }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0, 210, 255, 0.12) 0%, rgba(56, 189, 248, 0.05) 30%, transparent 65%)',
            filter: 'blur(40px)'
          }}
        />
      </motion.div>

      {/* FIXED Light Blue Ambient Light - ALWAYS VISIBLE */}
      <div className="fixed inset-0 z-10 pointer-events-none">
        {/* Main radial glow covering bottom right */}
        <motion.div
          className="absolute inset-0"
          animate={{
            opacity: [0.25, 0.8, 0.25],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            background: 'radial-gradient(circle at 85% 85%, rgba(0, 210, 255, 0.25) 0%, rgba(56, 189, 248, 0.18) 15%, rgba(2, 132, 199, 0.10) 25%, rgba(0, 210, 255, 0.05) 35%, transparent 60%)',
            filter: 'blur(45px)'
          }}
        />

        {/* Secondary layer for depth */}
        <motion.div
          className="absolute inset-0"
          animate={{
            opacity: [0.18, 0.7, 0.18],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          style={{
            background: 'radial-gradient(ellipse 80% 90% at 88% 88%, rgba(0, 210, 255, 0.20) 0%, rgba(56, 189, 248, 0.14) 18%, rgba(0, 210, 255, 0.06) 30%, transparent 65%)',
            filter: 'blur(55px)'
          }}
        />

        {/* Deformed organic layer */}
        <motion.div
          className="absolute inset-0"
          animate={{
            opacity: [0.2, 0.75, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          style={{
            background: 'radial-gradient(ellipse 70% 95% at 90% 82%, rgba(0, 210, 255, 0.18) 0%, rgba(56, 189, 248, 0.11) 20%, rgba(0, 210, 255, 0.04) 35%, transparent 70%)',
            filter: 'blur(60px)'
          }}
        />

        {/* Concentrated bottom-right glow */}
        <motion.div
          className="absolute bottom-0 right-0 w-[50vw] h-[50vh]"
          animate={{
            opacity: [0.35, 0.9, 0.35],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
          style={{
            background: 'radial-gradient(ellipse 100% 100% at 75% 75%, rgba(0, 210, 255, 0.28) 0%, rgba(56, 189, 248, 0.16) 25%, rgba(0, 210, 255, 0.06) 45%, transparent 75%)',
            filter: 'blur(35px)'
          }}
        />
      </div>
    </>
  )
}
