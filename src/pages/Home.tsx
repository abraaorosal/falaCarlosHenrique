import { motion } from 'framer-motion'
import { Hero } from '../components/Hero'
import { ProgressBar } from '../components/ProgressBar'
import { StatusHeader } from '../components/StatusHeader'
import { exerciseMap } from '../data/exercises'
import { useGameStore } from '../store/gameStore'
import { pageTransition, pageVariants } from '../utils/animations'
import { getDaysSince, getWeekForDay } from '../utils/game'

interface HomeProps {
  onOpenMission: () => void
  onStartExercise: (exerciseId: string) => void
}

const islands = [
  {
    week: 1,
    unlockDay: 1,
    title: 'Ilha Tropical',
    subtitle: 'Respiração, fala macia e caça-palavras',
    palette: 'from-emerald-300 to-brand-grass',
    emoji: '🌴',
  },
  {
    week: 2,
    unlockDay: 8,
    title: 'Serra do Ritmo',
    subtitle: 'Leitura aventureira e canções com ritmo',
    palette: 'from-amber-300 to-orange-500',
    emoji: '⛰️',
  },
  {
    week: 3,
    unlockDay: 15,
    title: 'Vulcão Gentil',
    subtitle: 'Começos suaves, pausas e histórias em blocos',
    palette: 'from-violet-400 to-brand-purple',
    emoji: '🌋',
  },
  {
    week: 4,
    unlockDay: 22,
    title: 'Castelo Dourado',
    subtitle: 'Perguntas, espelho e a grande jornada final',
    palette: 'from-yellow-300 to-brand-sun',
    emoji: '🏰',
  },
]

export const Home = ({ onOpenMission, onStartExercise }: HomeProps) => {
  const { currentDay, todayExercises, todayCompleted, lastSessionDate, completedDays, programCompleted } = useGameStore((state) => ({
    currentDay: state.currentDay,
    todayExercises: state.todayExercises,
    todayCompleted: state.todayCompleted,
    lastSessionDate: state.lastSessionDate,
    completedDays: state.completedDays,
    programCompleted: state.programCompleted,
  }))

  const currentWeek = getWeekForDay(currentDay)
  const nextExerciseId = todayExercises.find((exerciseId) => !todayCompleted.includes(exerciseId)) ?? todayExercises[0]
  const daysAway = getDaysSince(lastSessionDate)
  const missionProgress = todayExercises.length === 0 ? 0 : todayCompleted.length

  return (
    <motion.section
      className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pb-6 pt-6 sm:px-6"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
    >
      <div className="pointer-events-none absolute inset-x-0 top-6 -z-10 h-[440px] overflow-hidden">
        <div className="cloud left-[-8%] top-8 h-14 w-32 opacity-80" />
        <div className="cloud left-[15%] top-32 h-12 w-28 opacity-70 [animation-duration:28s]" />
        <div className="cloud left-[60%] top-16 h-16 w-36 opacity-70 [animation-duration:30s]" />
      </div>

      <StatusHeader
        eyebrow="Mundo de Aventura"
        title="Mapa do Carlos Henrique"
        subtitle={`Dia ${currentDay} de 30 • Semana ${currentWeek} • Cada ilha guarda um novo superpoder da voz do Carlos`}
      >
        {daysAway >= 3 && !programCompleted && (
          <div className="mt-5 rounded-3xl bg-brand-sky/20 p-4 text-base font-bold text-brand-dark">
            Sentimos sua falta, Carlos! Sem pressão: hoje você pode voltar do seu jeitinho 💙
          </div>
        )}
      </StatusHeader>

      <div className="relative overflow-hidden rounded-[36px] border border-white/40 bg-white/12 px-4 py-8 shadow-sky backdrop-blur-md sm:px-8">
        <div className="absolute left-1/2 top-10 h-[72%] w-2 -translate-x-1/2 rounded-full bg-white/20" />
        <div className="absolute left-1/2 top-[26%] h-24 w-24 -translate-x-1/2 rounded-full bg-brand-sun/30 blur-3xl" />

        <motion.div
          className="relative mx-auto mb-10 flex w-fit items-center justify-center rounded-full bg-white/20 p-4 shadow-sun"
          animate={{ y: [0, -12, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          <Hero mood={programCompleted ? 'excited' : 'happy'} className="h-[180px] w-[120px]" />
        </motion.div>
        <div className="mx-auto mb-8 flex w-fit flex-col items-center rounded-full bg-white/18 px-5 py-3 text-center text-white shadow-sky">
          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-white/80">Personagem principal</span>
          <span className="font-display text-2xl">Carlos Henrique</span>
        </div>

        <div className="grid gap-6">
          {islands.map((island, index) => {
            const unlocked = currentDay >= island.unlockDay || completedDays.includes(island.unlockDay)
            const active = island.week === currentWeek || (programCompleted && island.week === 4)
            const weekDays =
              island.week === 1 ? [1, 2, 3, 4, 5, 6, 7] : island.week === 2 ? [8, 9, 10, 11, 12, 13, 14] : island.week === 3 ? [15, 16, 17, 18, 19, 20, 21] : [22, 23, 24, 25, 26, 27, 28, 29, 30]
            const weekProgress = weekDays.filter((day) => completedDays.includes(day)).length

            return (
              <motion.div
                key={island.week}
                className={`relative ${
                  index % 2 === 0 ? 'sm:mr-auto sm:w-[78%]' : 'sm:ml-auto sm:w-[78%]'
                } rounded-[32px] border px-5 py-5 shadow-sky ${
                  unlocked ? 'border-white/60 bg-white/90' : 'border-white/20 bg-brand-dark/25 text-white'
                } ${active ? 'ring-4 ring-brand-sun/40' : ''}`}
                whileHover={{ scale: unlocked ? 1.01 : 1 }}
              >
                <div className={`mb-4 inline-flex rounded-[28px] bg-gradient-to-br ${island.palette} p-4 text-4xl text-white shadow-coral`}>
                  {island.emoji}
                </div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="max-w-[75%]">
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-purple/90">Semana {island.week}</p>
                    <h2 className="mt-2 font-display text-3xl leading-tight">{island.title}</h2>
                    <p className="mt-2 text-base font-bold opacity-80">{island.subtitle}</p>
                  </div>
                  <div className="rounded-full bg-brand-sun/20 px-4 py-3 text-sm font-extrabold">
                    {unlocked ? `${weekProgress}/${weekDays.length} dias` : `Abre no dia ${island.unlockDay}`}
                  </div>
                </div>
                {unlocked ? (
                  <div className="mt-4">
                    <ProgressBar
                      value={weekProgress}
                      max={weekDays.length}
                      label={active ? 'Você está aqui' : 'Progresso da ilha'}
                      helper={active ? 'Ilha em destaque' : 'Siga firme, Carlos'}
                      barClassName="from-brand-grass to-brand-sky"
                    />
                  </div>
                ) : (
                  <p className="mt-4 text-sm font-bold opacity-80">Essa ilha já está no horizonte. Cada missão abre um novo pedaço do mapa.</p>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>

      <motion.div
        className="glass-panel rounded-[34px] border border-white/60 p-5 shadow-coral"
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2 }}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-coral">Missão do dia</p>
            <h2 className="mt-2 font-display text-3xl text-brand-dark">Sua próxima aventura</h2>
            <p className="mt-2 text-base font-bold text-brand-dark/70">
              {programCompleted
                ? 'A jornada de 30 dias do Carlos Henrique foi concluída. Agora vale revisitar as ilhas favoritas.'
                : `${missionProgress} de ${todayExercises.length} desafios prontos. Tudo em passos curtos e acolhedores.`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => (nextExerciseId ? onStartExercise(nextExerciseId) : onOpenMission())}
            className="min-h-14 rounded-full bg-brand-coral px-6 py-3 text-base font-extrabold text-white shadow-coral transition hover:scale-[1.02] active:scale-95"
          >
            {programCompleted ? 'Revisitar missão' : missionProgress > 0 ? 'Continuar agora' : 'Começar missão'}
          </button>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {todayExercises.map((exerciseId) => {
            const exercise = exerciseMap[exerciseId]
            const done = todayCompleted.includes(exerciseId)

            return (
              <button
                key={exercise.id}
                type="button"
                onClick={() => onStartExercise(exercise.id)}
                className={`rounded-[26px] border p-4 text-left transition ${
                  done ? 'border-brand-grass bg-brand-grass/20' : 'border-white/50 bg-white/70'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-3xl">{exercise.emoji}</span>
                  <span className="rounded-full bg-white/60 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em]">
                    {done ? 'Feito' : 'Próximo'}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl text-brand-dark">{exercise.title}</h3>
                <p className="mt-1 text-sm font-bold text-brand-dark/70">{Math.round(exercise.duration / 60)} min de brincadeira guiada</p>
              </button>
            )
          })}
        </div>
      </motion.div>
    </motion.section>
  )
}
