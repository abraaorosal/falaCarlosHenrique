import type { ReactNode } from 'react'
import { AnimatedNumber } from './AnimatedNumber'
import { ProgressBar } from './ProgressBar'
import { useGameStore } from '../store/gameStore'
import { getLevelMeta, getNextLevelMeta } from '../utils/game'

interface StatusHeaderProps {
  eyebrow: string
  title: string
  subtitle: string
  children?: ReactNode
}

export const StatusHeader = ({ eyebrow, title, subtitle, children }: StatusHeaderProps) => {
  const { stars, xp, level } = useGameStore((state) => ({
    stars: state.stars,
    xp: state.xp,
    level: state.level,
  }))

  const levelMeta = getLevelMeta(level)
  const nextLevelMeta = getNextLevelMeta(level)
  const levelRange = nextLevelMeta.level === level ? 1 : nextLevelMeta.xp - levelMeta.xp
  const levelProgress = nextLevelMeta.level === level ? levelRange : xp - levelMeta.xp

  return (
    <header className="glass-panel rounded-[32px] border border-white/50 px-5 py-5 shadow-sky">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-[70%]">
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-brand-purple">{eyebrow}</p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-brand-dark">{title}</h1>
          <p className="mt-2 text-base font-bold text-brand-dark/70">{subtitle}</p>
        </div>
        <div className="rounded-full bg-brand-sun px-4 py-3 text-brand-dark shadow-sun">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em]">Estrelinhas</p>
          <p className="font-display text-2xl">
            <AnimatedNumber value={stars} /> ⭐
          </p>
        </div>
      </div>
      <div className="mt-5 space-y-2">
        <ProgressBar
          value={levelProgress}
          max={levelRange}
          label={`Nível ${level} • ${levelMeta.name}`}
          helper={nextLevelMeta.level === level ? 'Topo da jornada' : `${Math.max(0, nextLevelMeta.xp - xp)} XP para subir`}
          barClassName="from-brand-purple to-brand-coral"
        />
      </div>
      {children}
    </header>
  )
}
