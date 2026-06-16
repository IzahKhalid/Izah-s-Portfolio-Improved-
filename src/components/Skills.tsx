import type { CSSProperties } from 'react'
import { motion } from 'framer-motion'
import { skills } from '../data/portfolio'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useTilt } from '../hooks/useTilt'

const levelWidth: Record<string, string> = {
  Core: '88%',
  Basic: '58%',
}

function SkillCard({
  skill,
  index,
}: {
  skill: (typeof skills)[number]
  index: number
}) {
  const tiltRef = useTilt<HTMLElement>(10)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{
        duration: 0.75,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <article
        ref={tiltRef}
        className="skill-card reveal"
        style={{
          transitionDelay: `${0.1 + index * 0.1}s`,
          '--accent': skill.accent,
        } as CSSProperties}
      >
      <div className="skill-card__top">
        <span className="skill-card__level">{skill.level}</span>
        <div className="skill-card__line" />
      </div>
      <h3 className="skill-card__title">{skill.category}</h3>
      <ul className="skill-card__list">
        {skill.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="skill-card__meter">
        <motion.span
          className="skill-card__meter-fill"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ width: levelWidth[skill.level] ?? '70%' }}
        />
      </div>
      <div className="skill-card__glow" aria-hidden="true" />
      </article>
    </motion.div>
  )
}

export default function Skills() {
  const { ref, visible } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="skills"
      className={`skills section ${visible ? 'is-visible' : ''}`}
    >
      <div className="section__label">
        <span>03</span>
        <span>Expertise</span>
      </div>

      <div className="skills__header reveal">
        <h2 className="section__title">
          Skills shaped by
          <em> curiosity & craft.</em>
        </h2>
        <p className="skills__desc">
          A multidisciplinary toolkit — from expressive web interfaces to
          structured backend foundations.
        </p>
      </div>

      <div className="skills__grid">
        {skills.map((skill, index) => (
          <SkillCard key={skill.category} skill={skill} index={index} />
        ))}
      </div>
    </section>
  )
}
