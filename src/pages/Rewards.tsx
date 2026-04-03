import { motion } from 'framer-motion'
import { Badge } from '../components/Badge'
import { Hero } from '../components/Hero'
import { StatusHeader } from '../components/StatusHeader'
import { ACHIEVEMENTS } from '../data/exercises'
import { useGameStore } from '../store/gameStore'
import { pageTransition, pageVariants } from '../utils/animations'

export const Rewards = () => {
  const { unlockedAchievements, streak, completedDays } = useGameStore((state) => ({
    unlockedAchievements: state.unlockedAchievements,
    streak: state.streak,
    completedDays: state.completedDays,
  }))

  const lastUnlocked = unlockedAchievements[unlockedAchievements.length - 1]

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
        eyebrow="Salão de Troféus"
        title="Troféus do Carlos Henrique"
        subtitle="Cada estrelinha, cada canto e cada história do Carlos viram medalhas brilhantes na coleção."
      />

      <div className="grid gap-5 lg:grid-cols-[1.1fr_1.5fr]">
        <div className="glass-panel rounded-[34px] border border-white/50 p-6 shadow-sky">
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
            <Hero mood={lastUnlocked ? 'excited' : 'happy'} className="mx-auto h-[210px] w-[140px]" />
          </motion.div>
          <div className="mt-4 space-y-4 text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-purple">Carlos Henrique</p>
            <h2 className="font-display text-3xl text-brand-dark">
              {lastUnlocked ? 'Uma medalha está brilhando!' : 'A coleção está começando'}
            </h2>
            <p className="text-base font-bold text-brand-dark/70">
              {lastUnlocked
                ? 'A conquista mais recente foi mais um passo lindo da jornada do Carlos.'
                : 'A primeira conquista aparece logo no primeiro exercício concluído pelo Carlos.'}
            </p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[28px] bg-brand-sun/30 p-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-dark/70">Medalhas abertas</p>
              <p className="mt-2 font-display text-4xl text-brand-dark">{unlockedAchievements.length}</p>
            </div>
            <div className="rounded-[28px] bg-brand-coral/15 p-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-dark/70">Sequência atual</p>
              <p className="mt-2 font-display text-4xl text-brand-dark">{streak} 🔥</p>
            </div>
            <div className="rounded-[28px] bg-brand-grass/15 p-4 sm:col-span-2">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-dark/70">Dias estrelados</p>
              <p className="mt-2 font-display text-4xl text-brand-dark">{completedDays.length}/30</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {ACHIEVEMENTS.map((achievement) => (
            <Badge
              key={achievement.id}
              achievement={achievement}
              unlocked={unlockedAchievements.includes(achievement.id)}
              highlighted={achievement.id === lastUnlocked}
            />
          ))}
        </div>
      </div>
    </motion.section>
  )
}
