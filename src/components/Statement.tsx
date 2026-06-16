import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function Statement() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.92])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3])
  const lineX = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])
  const designX = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])
  const codeX = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])
  const craftX = useTransform(scrollYProgress, [0, 1], ['0%', '-4%'])

  return (
    <section ref={ref} className="statement">
      <motion.div className="statement__inner" style={{ scale, opacity }}>
        <motion.p className="statement__line statement__line--muted" style={{ x: lineX }}>
          Where elegance meets engineering —
        </motion.p>
        <h2 className="statement__headline">
          <motion.span style={{ x: designX }}>Design</motion.span>
          <span className="statement__times">×</span>
          <motion.span style={{ x: codeX }}>Code</motion.span>
          <span className="statement__times">×</span>
          <motion.span style={{ x: craftX }}>Craft</motion.span>
        </h2>
      </motion.div>
      <div className="statement__orb" aria-hidden="true" />
    </section>
  )
}
