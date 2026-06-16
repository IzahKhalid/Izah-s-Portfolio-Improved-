import { motion } from 'framer-motion'

type SplitTextProps = {
  text: string
  className?: string
  delay?: number
  as?: 'h1' | 'h2' | 'p' | 'span'
}

export default function SplitText({
  text,
  className = '',
  delay = 0,
  as: Tag = 'span',
}: SplitTextProps) {
  const words = text.split(' ')

  return (
    <Tag className={`split-text ${className}`} aria-label={text}>
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} className="split-text__word">
          {word.split('').map((char, charIndex) => (
            <motion.span
              key={`${wordIndex}-${charIndex}`}
              className="split-text__char"
              initial={{ opacity: 0, y: '110%', rotateX: -80 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 0.7,
                delay: delay + wordIndex * 0.06 + charIndex * 0.025,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ display: 'inline-block', transformOrigin: 'bottom' }}
            >
              {char}
            </motion.span>
          ))}
          {wordIndex < words.length - 1 ? '\u00A0' : null}
        </span>
      ))}
    </Tag>
  )
}
