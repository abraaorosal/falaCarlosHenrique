import { motion } from 'framer-motion'
import type { Achievement } from '../data/exercises'

interface BadgeProps {
  achievement: Achievement
  unlocked: boolean
  highlighted?: boolean
}

export const Badge = ({ achievement, unlocked, highlighted = false }: BadgeProps) => {
  return (
    <motion.div
      className={`rounded-3xl border p-4 text-left shadow-sky ${
        unlocked
          ? 'border-white/70 bg-gradient-to-br from-white/95 to-[#fff3d9] text-brand-dark'
          : 'border-white/20 bg-white/10 text-white/70'
      } ${highlighted ? 'ring-4 ring-brand-sun/50' : ''}`}
      initial={unlocked ? { rotateY: 0, scale: 0.9 } : false}
      animate={unlocked ? { rotateY: [0, 360], scale: [0, 1.2, 1] } : { scale: 1 }}
      transition={{ duration: unlocked ? 0.9 : 0.2 }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/70 text-3xl shadow-sun">
        {unlocked ? achievement.icon : '🔒'}
      </div>
      <h3 className="font-display text-lg">{achievement.title}</h3>
      <p className="mt-1 text-sm leading-snug">{achievement.desc}</p>
      <p className="mt-3 text-xs font-extrabold uppercase tracking-[0.18em]">
        {unlocked ? 'Desbloqueada' : 'Ainda vai chegar'}
      </p>
    </motion.div>
  )
}
