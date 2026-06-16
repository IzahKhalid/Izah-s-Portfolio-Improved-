import { motion } from 'framer-motion'
import { highlights, profile } from '../data/portfolio'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function About() {
  const { ref, visible } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="about"
      className={`about section ${visible ? 'is-visible' : ''}`}
    >
      <div className="section__label">
        <span>01</span>
        <span>About</span>
      </div>

      <div className="about__grid">
        <motion.div
          className="about__intro reveal"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="section__title">
            Code with taste,
            <em> build with purpose.</em>
          </h2>
          <p className="about__text">
            I&apos;m {profile.name} — a developer who blends front-end finesse with
            systems-level thinking. From polished React interfaces to foundational
            C++ and .NET work, I approach every project with the same standard:
            clean architecture, thoughtful detail, and experiences that feel
            effortless to use.
          </p>
          <p className="about__text about__text--muted">
            {profile.location}. Open to collaborations, internships, and
            projects where design and engineering meet.
          </p>
        </motion.div>

        <div className="about__stats">
          {highlights.map((item, index) => (
            <motion.article
              key={item.label}
              className="stat-card reveal"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-8%' }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ x: 8, borderColor: 'rgba(212, 165, 116, 0.35)' }}
            >
              <motion.span
                className="stat-card__number"
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1, type: 'spring' }}
              >
                {item.number}
              </motion.span>
              <h3 className="stat-card__label">{item.label}</h3>
              <p className="stat-card__detail">{item.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
