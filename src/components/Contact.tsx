import { motion } from 'framer-motion'
import { profile } from '../data/portfolio'
import { useScrollReveal } from '../hooks/useScrollReveal'

const contacts = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-9Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path d="m5 8 7 5 7-5" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: 'IzahKhalid',
    href: profile.github,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .3-1.7.8-2.1-2.6-.3-5.3-1.3-5.3-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a8.8 8.8 0 0 1 4.6-1.2c1.6 0 3.1.5 4.6 1.2 2.2-1.7 3.1-1.2 3.1-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.6-2.7 5.6-5.3 5.9.5.4.9 1.2.9 2.5V21"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'Izah Khalid',
    href: profile.linkedin,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8 11v5M8 8v.01M12 16v-3c0-1.7 1.3-3 3-3s3 1.3 3 3v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
]

export default function Contact() {
  const { ref, visible } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="contact"
      className={`contact section ${visible ? 'is-visible' : ''}`}
    >
      <div className="section__label">
        <span>04</span>
        <span>Connect</span>
      </div>

      <motion.div
        className="contact__panel reveal"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="contact__panel-border" aria-hidden="true" />
        <div className="contact__copy">
          <h2 className="section__title section__title--light">
            Let&apos;s create something
            <em> unforgettable.</em>
          </h2>
          <p className="contact__text">
            Whether it&apos;s a portfolio refresh, a product idea, or a chance to
            collaborate — I&apos;d love to hear from you.
          </p>
        </div>

        <div className="contact__links">
          {contacts.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.label === 'Email' ? undefined : '_blank'}
              rel={item.label === 'Email' ? undefined : 'noreferrer'}
              className="contact-card reveal"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.15 + index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ x: 12, scale: 1.01 }}
            >
              <span className="contact-card__icon">{item.icon}</span>
              <span className="contact-card__meta">
                <span className="contact-card__label">{item.label}</span>
                <span className="contact-card__value">{item.value}</span>
              </span>
              <motion.span
                className="contact-card__arrow"
                aria-hidden="true"
                whileHover={{ x: 4, y: -4 }}
              >
                ↗
              </motion.span>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
