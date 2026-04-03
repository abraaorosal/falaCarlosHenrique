import { motion } from 'framer-motion'
import type { Exercise } from '../data/exercises'

interface ExerciseCardProps {
  exercise: Exercise
  status: 'pending' | 'done' | 'partial'
  actionLabel?: string
  onClick?: () => void
}

const statusText = {
  pending: 'Pronto para brincar',
  partial: 'Você já começou',
  done: 'Missão cumprida',
}

export const ExerciseCard = ({ exercise, status, actionLabel, onClick }: ExerciseCardProps) => {
  const isDone = status === 'done'
  const isClickable = Boolean(onClick)

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: isClickable ? 1.02 : 1 }}
      whileTap={{ scale: isClickable ? 0.98 : 1 }}
      disabled={!isClickable}
      className={`w-full rounded-[28px] border border-white/50 p-5 text-left shadow-sky transition ${
        isDone ? 'bg-white/85' : 'bg-white/92'
      }`}
    >
      <div className={`mb-4 rounded-[24px] bg-gradient-to-br ${exercise.color} p-4 text-white shadow-coral`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-3xl">{exercise.emoji}</p>
            <h3 className="mt-2 font-display text-2xl leading-tight">{exercise.title}</h3>
          </div>
          <div className="rounded-full bg-white/20 px-3 py-2 text-xs font-extrabold uppercase tracking-[0.18em]">
            {statusText[status]}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 text-sm font-bold text-brand-dark/80">
        <span className="rounded-full bg-brand-sun/30 px-3 py-1">⭐ +{exercise.stars}</span>
        <span className="rounded-full bg-brand-purple/15 px-3 py-1 text-brand-purple">XP +{exercise.xp}</span>
        <span className="rounded-full bg-brand-sky/20 px-3 py-1">{Math.round(exercise.duration / 60)} min</span>
      </div>
      <p className="mt-4 text-base text-brand-dark/80">{exercise.completionMessage}</p>
      {isClickable && (
        <div className="mt-4 inline-flex min-h-14 items-center rounded-full bg-brand-coral px-5 py-3 text-base font-extrabold text-white shadow-coral">
          {actionLabel ?? (status === 'done' ? 'Recomeçar exercício' : status === 'partial' ? 'Continuar missão' : 'Começar agora')}
        </div>
      )}
    </motion.button>
  )
}
