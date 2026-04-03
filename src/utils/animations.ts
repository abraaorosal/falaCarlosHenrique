export const pageVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -30 },
}

export const pageTransition = {
  duration: 0.32,
  ease: 'easeOut',
}

export const cardSpring = {
  type: 'spring',
  stiffness: 300,
  damping: 20,
} as const
