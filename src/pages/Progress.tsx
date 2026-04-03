import { useState } from 'react'
import { motion } from 'framer-motion'
import { StatusHeader } from '../components/StatusHeader'
import { exerciseMap } from '../data/exercises'
import { useGameStore } from '../store/gameStore'
import { pageTransition, pageVariants } from '../utils/animations'
import { getDaysSince } from '../utils/game'

export const Progress = () => {
  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  const { dayProgress, completedDays, currentDay, streak, lastSessionDate } = useGameStore((state) => ({
    dayProgress: state.dayProgress,
    completedDays: state.completedDays,
    currentDay: state.currentDay,
    streak: state.streak,
    lastSessionDate: state.lastSessionDate,
  }))

  const daysAway = getDaysSince(lastSessionDate)
  const activeDay = selectedDay ? dayProgress[selectedDay] : null

  return (
    <motion.section
      className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pb-6 pt-6 sm:px-6"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
    >
      <StatusHeader
        eyebrow="Jornada do Carlos"
        title="Calendário de Estrelas"
        subtitle="Cada dia completo do Carlos acende uma estrela dourada. Dias parciais guardam o que já foi vivido."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="glass-panel rounded-[32px] border border-white/50 p-5 shadow-sky">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-coral">Sequência atual</p>
          <p className="mt-2 font-display text-5xl text-brand-dark">{streak} 🔥</p>
          <p className="mt-2 text-base font-bold text-brand-dark/70">Sete dias seguidos acendem uma conquista especial.</p>
        </div>
        <div className="glass-panel rounded-[32px] border border-white/50 p-5 shadow-sky">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-purple">Dias completos</p>
          <p className="mt-2 font-display text-5xl text-brand-dark">{completedDays.length}</p>
          <p className="mt-2 text-base font-bold text-brand-dark/70">A cada semana finalizada, uma nova ilha se abre.</p>
        </div>
        <div className="glass-panel rounded-[32px] border border-white/50 p-5 shadow-sky">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-grass">Hoje</p>
          <p className="mt-2 font-display text-5xl text-brand-dark">Dia {currentDay}</p>
          <p className="mt-2 text-base font-bold text-brand-dark/70">Clique em um dia cheio para ver o que já foi conquistado.</p>
        </div>
      </div>

      {daysAway >= 3 && (
        <div className="glass-panel rounded-[28px] border border-white/50 p-4 text-base font-bold text-brand-dark shadow-sky">
          Sentimos sua falta, Carlos! Seu calendário está guardado com carinho e pronto para continuar quando quiser.
        </div>
      )}

      <div className="glass-panel rounded-[36px] border border-white/50 p-5 shadow-sky">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-purple">30 dias</p>
            <h2 className="mt-2 font-display text-3xl text-brand-dark">Sua trilha de estrelas</h2>
          </div>
          <p className="rounded-full bg-brand-sun/35 px-4 py-2 text-sm font-extrabold text-brand-dark">Toque para ver detalhes</p>
        </div>

        <div className="grid grid-cols-5 gap-3 sm:grid-cols-6 md:grid-cols-10">
          {Array.from({ length: 30 }, (_, index) => {
            const day = index + 1
            const log = dayProgress[day]
            const completed = completedDays.includes(day)
            const partial = !completed && Boolean(log?.exercises.length)
            const future = !completed && !partial && day > currentDay

            return (
              <button
                key={day}
                type="button"
                onClick={() => (completed || partial ? setSelectedDay(day) : undefined)}
                className={`relative flex aspect-square items-center justify-center rounded-[24px] border text-center font-display text-2xl shadow-sky transition ${
                  completed
                    ? 'border-brand-sun/60 bg-gradient-to-br from-brand-sun to-yellow-300 text-brand-dark'
                    : partial
                      ? 'border-brand-sky/60 bg-gradient-to-br from-white/90 via-brand-sky/20 to-brand-grass/25 text-brand-dark'
                      : future
                        ? 'border-white/20 bg-white/10 text-white/60'
                        : 'border-white/40 bg-white/50 text-brand-dark'
                }`}
              >
                <span className="absolute left-2 top-2 text-xs font-extrabold">{day}</span>
                <span>{completed ? '⭐' : partial ? '◐' : '•'}</span>
              </button>
            )
          })}
        </div>
      </div>

      {activeDay && selectedDay && (
        <div className="glass-panel rounded-[34px] border border-white/50 p-5 shadow-coral">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-coral">Detalhes do dia</p>
              <h2 className="mt-2 font-display text-3xl text-brand-dark">Dia {selectedDay}</h2>
              <p className="mt-2 text-base font-bold text-brand-dark/70">
                {activeDay.completed ? 'Missão finalizada com estrela dourada.' : 'Alguns desafios já foram explorados neste dia.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedDay(null)}
              className="min-h-14 rounded-full bg-brand-dark px-5 py-3 text-base font-extrabold text-white"
            >
              Fechar detalhes
            </button>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {activeDay.exercises.map((exerciseId) => (
              <div key={exerciseId} className="rounded-[24px] bg-white/70 p-4">
                <p className="text-3xl">{exerciseMap[exerciseId].emoji}</p>
                <h3 className="mt-2 font-display text-2xl text-brand-dark">{exerciseMap[exerciseId].title}</h3>
                <p className="mt-1 text-sm font-bold text-brand-dark/70">{exerciseMap[exerciseId].completionMessage}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.section>
  )
}
