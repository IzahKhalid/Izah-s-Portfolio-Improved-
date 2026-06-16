import { motion } from 'framer-motion'

const shapes = [
  { size: 120, top: '12%', left: '8%', delay: 0 },
  { size: 80, top: '60%', left: '85%', delay: 0.4 },
  { size: 50, top: '78%', left: '15%', delay: 0.8 },
  { size: 100, top: '35%', left: '92%', delay: 0.2 },
]

export default function FloatingShapes() {
  return (
    <div className="floating-shapes" aria-hidden="true">
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          className="floating-shapes__item"
          style={{
            width: shape.size,
            height: shape.size,
            top: shape.top,
            left: shape.left,
          }}
          animate={{
            y: [0, -24, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 8 + index * 2,
            repeat: Infinity,
            delay: shape.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
