import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type PreloaderProps = {
  onComplete: () => void
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [count, setCount] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    document.body.classList.add('is-loading')
    return () => document.body.classList.remove('is-loading')
  }, [])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCount((value) => Math.min(value + 2, 100))
    }, 16)

    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    if (count < 100) return

    const revealTimer = window.setTimeout(() => setExiting(true), 500)
    const completeTimer = window.setTimeout(onComplete, 1300)

    return () => {
      window.clearTimeout(revealTimer)
      window.clearTimeout(completeTimer)
    }
  }, [count, onComplete])

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          className="preloader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="preloader__inner">
            <motion.div
              className="preloader__ring"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />
            <motion.span
              className="preloader__monogram"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              IK
            </motion.span>
            <span className="preloader__count">{count}%</span>
          </div>
        </motion.div>
      ) : (
        <motion.div className="preloader preloader--exit" initial={{ opacity: 1 }}>
          <motion.div
            className="preloader__curtain preloader__curtain--left"
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="preloader__curtain preloader__curtain--right"
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.06 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
