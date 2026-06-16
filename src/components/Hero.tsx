import { motion } from 'framer-motion'
import { profile } from '../data/portfolio'
import SplitText from './SplitText'
import MagneticButton from './MagneticButton'

export default function Hero() {
  const [firstName, lastName] = profile.name.split(' ')

  return (
    <section className="hero" id="home">
      <div className="hero__ambient" aria-hidden="true">
        <div className="hero__orb hero__orb--gold" />
        <div className="hero__orb hero__orb--violet" />
        <div className="hero__orb hero__orb--rose" />
        <div className="hero__grid" />
      </div>

      <div className="hero__content">
        <motion.p
          className="hero__eyebrow"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero__pulse" />
          Portfolio — 2026
        </motion.p>

        <h1 className="hero__title">
          <motion.span
            className="hero__line hero__line--dim"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
          >
            Crafting
          </motion.span>
          <span className="hero__line hero__line--accent">
            <SplitText text={firstName} delay={1.4} />
          </span>
          <span className="hero__line hero__line--outline">
            <SplitText text={lastName} delay={1.65} />
          </span>
        </h1>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <MagneticButton href="#contact" className="btn btn--primary">
            Start a conversation
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </MagneticButton>
          <MagneticButton
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn--ghost"
          >
            View GitHub
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        className="hero__visual"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero__frame">
          <motion.div
            className="hero__orbit hero__orbit--outer"
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="hero__orbit hero__orbit--inner"
            animate={{ rotate: -360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          />
          <div className="hero__portrait">
            <div className="hero__initials">IK</div>
            <div className="hero__shine" />
          </div>
          <motion.div
            className="hero__badge hero__badge--top"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            React
          </motion.div>
          <motion.div
            className="hero__badge hero__badge--right"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            JavaScript
          </motion.div>
          <motion.div
            className="hero__badge hero__badge--bottom"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            C++
          </motion.div>
        </div>
        <div className="hero__scroll">
          <span>Scroll</span>
          <div className="hero__scroll-line" />
        </div>
      </motion.div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...Array(2)].map((_, group) => (
            <div key={group} className="marquee__group">
              <span>Web Development</span>
              <span className="marquee__dot" />
              <span>Mobile Apps</span>
              <span className="marquee__dot" />
              <span>.NET Framework</span>
              <span className="marquee__dot" />
              <span>Systems & C++</span>
              <span className="marquee__dot" />
              <span>Izah Khalid</span>
              <span className="marquee__dot" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
