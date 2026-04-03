import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface StarRainProps {
  active: boolean
}

interface StarSeed {
  id: number
  left: number
  delay: number
  duration: number
  drift: number
  size: number
}

const createSeed = (id: number): StarSeed => ({
  id,
  left: Math.random() * 100,
  delay: Math.random(),
  duration: 1 + Math.random(),
  drift: -20 + Math.random() * 40,
  size: 18 + Math.random() * 18,
})

const StarShape = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 1.8L15.3 8.5L22.7 9.6L17.4 14.8L18.7 22.2L12 18.7L5.3 22.2L6.6 14.8L1.3 9.6L8.7 8.5L12 1.8Z"
      fill="#FFD166"
      stroke="#FFF8F0"
      strokeWidth="1.1"
    />
  </svg>
)

export const StarRain = ({ active }: StarRainProps) => {
  const [seeds, setSeeds] = useState<StarSeed[]>([])

  useEffect(() => {
    if (!active) {
      return
    }

    setSeeds(Array.from({ length: 20 }, (_, index) => createSeed(index)))
  }, [active])

  return (
    <AnimatePresence>
      {active && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {seeds.map((seed) => (
            <motion.div
              key={seed.id}
              className="absolute -top-10"
              style={{ left: `${seed.left}%` }}
              initial={{ opacity: 0, y: -30, x: 0, rotate: 0, scale: 0.5 }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: ['0%', '115vh'],
                x: [0, seed.drift],
                rotate: [0, 90, 180],
                scale: [0.5, 1, 0.75],
              }}
              exit={{ opacity: 0 }}
              transition={{
                delay: seed.delay,
                duration: seed.duration,
                ease: 'easeIn',
              }}
            >
              <StarShape size={seed.size} />
            </motion.div>
          ))}
        </div>
      )}
    </AnimatePresence>
  )
}
