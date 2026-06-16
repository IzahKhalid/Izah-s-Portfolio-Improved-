import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const items = [
  {
    title: 'Interface Design',
    tag: 'Web',
    gradient: 'linear-gradient(135deg, #2a2438 0%, #d4a574 100%)',
    size: 'large',
  },
  {
    title: 'Mobile Experiences',
    tag: 'App',
    gradient: 'linear-gradient(135deg, #1a2530 0%, #7eb8c9 100%)',
    size: 'medium',
  },
  {
    title: 'Systems Logic',
    tag: 'C++',
    gradient: 'linear-gradient(135deg, #201818 0%, #c49b9b 100%)',
    size: 'medium',
  },
  {
    title: 'Full-Stack Flow',
    tag: '.NET',
    gradient: 'linear-gradient(135deg, #181828 0%, #9b8ec4 100%)',
    size: 'large',
  },
  {
    title: 'Creative Code',
    tag: 'React',
    gradient: 'linear-gradient(135deg, #1c1a14 0%, #e8c9a0 100%)',
    size: 'medium',
  },
]

export default function Showcase() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.1)

  return (
    <section
      ref={ref}
      id="showcase"
      className={`showcase section ${visible ? 'is-visible' : ''}`}
    >
      <div className="showcase__header reveal">
        <div className="section__label">
          <span>02</span>
          <span>Selected Work</span>
        </div>
        <h2 className="section__title">
          Crafted with
          <em> precision.</em>
        </h2>
      </div>

      <div className="showcase__track-wrap reveal">
        <div className="showcase__track">
          {items.map((item, index) => (
            <motion.article
              key={item.title}
              className={`showcase-card showcase-card--${item.size}`}
              style={{ background: item.gradient }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ scale: 1.03, y: -8 }}
            >
              <span className="showcase-card__tag">{item.tag}</span>
              <h3 className="showcase-card__title">{item.title}</h3>
              <div className="showcase-card__shine" />
            </motion.article>
          ))}
        </div>
      </div>

      <div className="marquee marquee--reverse" aria-hidden="true">
        <div className="marquee__track marquee__track--reverse">
          {[...Array(2)].map((_, group) => (
            <div key={group} className="marquee__group">
              <span>Design</span>
              <span className="marquee__dot" />
              <span>Develop</span>
              <span className="marquee__dot" />
              <span>Deliver</span>
              <span className="marquee__dot" />
              <span>Iterate</span>
              <span className="marquee__dot" />
              <span>Refine</span>
              <span className="marquee__dot" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
