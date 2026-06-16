import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const springX = useSpring(0, { stiffness: 120, damping: 20 })
  const springY = useSpring(0, { stiffness: 120, damping: 20 })

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY })
      springX.set(event.clientX)
      springY.set(event.clientY)
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [springX, springY])

  return (
    <>
      <motion.div
        className="cursor-glow cursor-glow--main"
        aria-hidden="true"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
      <motion.div
        className="cursor-glow cursor-glow--trail"
        aria-hidden="true"
        style={{
          left: position.x,
          top: position.y,
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </>
  )
}
