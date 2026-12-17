// Adaptación de React Bits BlurText (https://reactbits.dev/text-animations/blur-text).
// Solo necesitamos la entrada por palabras al montar cada escena.
import { motion } from 'motion/react'

type Props = { text: string; delay: number; className?: string }

export default function BlurText({ text, delay, className }: Props) {
  return (
    <p className={`flex flex-wrap gap-x-[0.27em] ${className}`}>
      <span className="sr-only select-none">{text}</span>
      {text.split(' ').map((word, index) => (
        <motion.span
          aria-hidden="true"
          key={index}
          className="inline-block"
          initial={{ filter: 'blur(8px)', opacity: 0, y: 8 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: .45, delay: index * delay / 1000 }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  )
}
