import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExerciseCard } from '../components/ExerciseCard'
import { Hero } from '../components/Hero'
import { Modal } from '../components/Modal'
import { ProgressBar } from '../components/ProgressBar'
import { StarRain } from '../components/StarRain'
import { StatusHeader } from '../components/StatusHeader'
import { Timer } from '../components/Timer'
import { ACHIEVEMENTS, exerciseMap } from '../data/exercises'
import { useSounds } from '../hooks/useSounds'
import { useTimer } from '../hooks/useTimer'
import { useGameStore } from '../store/gameStore'
import { cardSpring, pageTransition, pageVariants } from '../utils/animations'
import { getDaysSince, getWeekForDay } from '../utils/game'

interface ExercisePageProps {
  activeExerciseId: string | null
  onStartExercise: (exerciseId: string) => void
  onExitExercise: () => void
  onReturnToMap: () => void
}

interface CelebrationState {
  mode: 'exercise' | 'day'
  title: string
  message: string
  xp: number
  stars: number
  newAchievements: string[]
  nextExerciseId: string | null
  levelUp: boolean
  streak?: number
  programCompleted?: boolean
}

export const Exercise = ({ activeExerciseId, onStartExercise, onExitExercise, onReturnToMap }: ExercisePageProps) => {
  const [stepIndex, setStepIndex] = useState(0)
  const [tipOpen, setTipOpen] = useState(false)
  const [restMoments, setRestMoments] = useState(0)
  const [celebration, setCelebration] = useState<CelebrationState | null>(null)

  const { playSuccess, playCoin, playLevelUp, playClick } = useSounds()
  const {
    currentDay,
    todayExercises,
    todayCompleted,
    completedDays,
    lastSessionDate,
    programCompleted,
    completeExercise,
    completeDay,
    resetTodayChallenges,
  } = useGameStore((state) => ({
    currentDay: state.currentDay,
    todayExercises: state.todayExercises,
    todayCompleted: state.todayCompleted,
    completedDays: state.completedDays,
    lastSessionDate: state.lastSessionDate,
    programCompleted: state.programCompleted,
    completeExercise: state.completeExercise,
    completeDay: state.completeDay,
    resetTodayChallenges: state.resetTodayChallenges,
  }))

  const exercise = activeExerciseId ? exerciseMap[activeExerciseId] : null
  const alreadyCompletedToday = exercise ? todayCompleted.includes(exercise.id) : false
  const currentStep = exercise?.instructions[stepIndex]
  const defaultDuration = exercise ? Math.max(15, Math.round(exercise.duration / exercise.instructions.length)) : 20
  const stepDuration = currentStep?.duration ?? defaultDuration
  const allExercisesCompleted = todayCompleted.length === todayExercises.length && !completedDays.includes(currentDay)
  const nextExerciseId = todayExercises.find((exerciseId) => !todayCompleted.includes(exerciseId)) ?? null
  const daysAway = getDaysSince(lastSessionDate)

  const handleAdvance = (withRest = false) => {
    if (!exercise) {
      return
    }

    if (withRest) {
      setRestMoments((current) => current + 1)
    }

    if (stepIndex >= exercise.instructions.length - 1) {
      if (alreadyCompletedToday) {
        const pendingNext = todayExercises.find((exerciseId) => !todayCompleted.includes(exerciseId)) ?? null

        playSuccess()

        setCelebration({
          mode: 'exercise',
          title: 'Exercício reiniciado!',
          message: `${exercise.completionMessage} Você revisitou esse desafio do começo ao fim.`,
          xp: 0,
          stars: 0,
          newAchievements: [],
          nextExerciseId: pendingNext,
          levelUp: false,
        })

        return
      }

      const before = useGameStore.getState()
      completeExercise(exercise.id)
      const after = useGameStore.getState()
      const unlockedNow = after.unlockedAchievements.filter((achievement) => !before.unlockedAchievements.includes(achievement))
      const completedAll = after.todayCompleted.length === after.todayExercises.length && !after.completedDays.includes(after.currentDay)
      const pendingNext = after.todayExercises.find((exerciseId) => !after.todayCompleted.includes(exerciseId)) ?? null

      playSuccess()
      playCoin()
      if (after.level > before.level) {
        playLevelUp()
      }

      setCelebration({
        mode: 'exercise',
        title: 'Exercício concluído!',
        message: `${exercise.completionMessage} ${restMoments > 0 || withRest ? 'Você foi no seu ritmo, Carlos, e isso também é poder.' : 'Tudo com calma e coragem.'}`,
        xp: after.xp - before.xp,
        stars: after.stars - before.stars,
        newAchievements: unlockedNow,
        nextExerciseId: completedAll ? null : pendingNext,
        levelUp: after.level > before.level,
      })

      return
    }

    setStepIndex((current) => current + 1)
  }

  const timer = useTimer({
    duration: stepDuration,
    autoStart: Boolean(exercise) && !celebration,
    onComplete: () => handleAdvance(false),
  })

  const handleRestartExercise = () => {
    if (!exercise) {
      return
    }

    setStepIndex(0)
    setRestMoments(0)
    setCelebration(null)
    timer.restart(exercise.instructions[0]?.duration ?? defaultDuration)
  }

  useEffect(() => {
    setStepIndex(0)
    setTipOpen(false)
    setRestMoments(0)
    setCelebration(null)
  }, [activeExerciseId])

  const handleCelebrateDay = () => {
    const before = useGameStore.getState()
    completeDay()
    const after = useGameStore.getState()
    const unlockedNow = after.unlockedAchievements.filter((achievement) => !before.unlockedAchievements.includes(achievement))

    playSuccess()
    if (after.stars > before.stars) {
      playCoin()
    }
    if (after.level > before.level) {
      playLevelUp()
    }

    setCelebration({
      mode: 'day',
      title: after.programCompleted ? 'Jornada lendária concluída!' : 'Missão do dia encerrada!',
      message: after.programCompleted
        ? 'As quatro ilhas foram exploradas. Carlos Henrique terminou a jornada de 30 dias com brilho total.'
        : 'A estrela do calendário foi acesa. Amanhã uma nova ilha espera por você.',
      xp: after.xp - before.xp,
      stars: after.stars - before.stars,
      newAchievements: unlockedNow,
      nextExerciseId: null,
      levelUp: after.level > before.level,
      streak: after.streak,
      programCompleted: after.programCompleted,
    })
  }

  const handleCelebrationAction = () => {
    if (!celebration) {
      return
    }

    playClick()

    if (celebration.mode === 'exercise' && !celebration.nextExerciseId && useGameStore.getState().todayCompleted.length === useGameStore.getState().todayExercises.length && !useGameStore.getState().completedDays.includes(useGameStore.getState().currentDay)) {
      handleCelebrateDay()
      return
    }

    if (celebration.mode === 'exercise' && celebration.nextExerciseId) {
      onStartExercise(celebration.nextExerciseId)
      return
    }

    setCelebration(null)
    onExitExercise()
    onReturnToMap()
  }

  if (!exercise) {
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
          eyebrow="Missão de Hoje"
          title="Desafios da voz"
          subtitle={`Dia ${currentDay} • Semana ${getWeekForDay(currentDay)} • Exercícios curtos, lúdicos e acompanhados por um adulto`}
        >
          {daysAway >= 3 && !programCompleted && (
            <div className="mt-5 rounded-3xl bg-brand-sky/20 p-4 text-base font-bold text-brand-dark">
              Sentimos sua falta, Carlos! A missão ficou guardada direitinho para continuar sem pressa.
            </div>
          )}
        </StatusHeader>

        <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
          <div className="glass-panel rounded-[34px] border border-white/50 p-6 shadow-sky">
            <motion.div animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
              <Hero mood={allExercisesCompleted ? 'excited' : 'thinking'} className="mx-auto h-[210px] w-[140px]" />
            </motion.div>
            <h2 className="mt-4 text-center font-display text-3xl text-brand-dark">
              {allExercisesCompleted ? 'Tudo pronto para a grande celebração!' : 'Sua missão está pronta'}
            </h2>
            <p className="mt-2 text-center text-base font-bold text-brand-dark/70">
              {allExercisesCompleted
                ? 'Os desafios do dia já foram feitos. Falta só acender a estrela do calendário.'
                : `${todayCompleted.length} de ${todayExercises.length} exercícios foram explorados. Você pode seguir de onde parou.`}
            </p>
            <div className="mt-5">
              <ProgressBar
                value={todayCompleted.length}
                max={todayExercises.length}
                label="Andamento da missão"
                helper={`${todayCompleted.length}/${todayExercises.length}`}
                barClassName="from-brand-grass to-brand-sun"
              />
            </div>
            <button
              type="button"
              onClick={() => (allExercisesCompleted ? handleCelebrateDay() : nextExerciseId ? onStartExercise(nextExerciseId) : onReturnToMap())}
              className="mt-6 min-h-14 w-full rounded-full bg-brand-coral px-5 py-3 text-base font-extrabold text-white shadow-coral transition hover:scale-[1.02] active:scale-95"
            >
              {allExercisesCompleted ? 'Encerrar missão com festa' : 'Começar próximo exercício'}
            </button>
            {todayCompleted.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    resetTodayChallenges()
                    setCelebration(null)
                  }}
                  className="mt-3 min-h-14 w-full rounded-full border-2 border-[#1A1A2E]/12 bg-white px-5 py-3 text-base font-extrabold text-[#1A1A2E] transition hover:scale-[1.01] active:scale-95"
                >
                  Zerar desafios de hoje
                </button>
                <p className="mt-3 text-center text-sm font-bold text-brand-dark/65">
                  Isso volta a missão para 0/{todayExercises.length} e remove as recompensas ganhas hoje.
                </p>
              </>
            )}
          </div>

          <div className="grid gap-4">
            {todayExercises.map((exerciseId) => (
              <ExerciseCard
                key={exerciseId}
                exercise={exerciseMap[exerciseId]}
                status={todayCompleted.includes(exerciseId) ? 'done' : 'pending'}
                actionLabel={todayCompleted.includes(exerciseId) ? 'Recomeçar exercício' : undefined}
                onClick={() => onStartExercise(exerciseId)}
              />
            ))}
          </div>
        </div>

        <AnimatePresence>
          {celebration && (
            <motion.div
              className="fixed inset-0 z-40 flex items-end justify-center bg-brand-dark/55 p-4 sm:items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <StarRain active />
              <motion.div
                className="glass-panel relative w-full max-w-xl rounded-[36px] border border-white/60 p-6 shadow-coral"
                initial={{ opacity: 0, scale: 0.92, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 20 }}
              >
                <div className="mx-auto w-fit rounded-full bg-brand-sun/40 p-4">
                  <Hero mood="excited" className="h-[140px] w-[90px]" />
                </div>
                <h2 className="mt-4 text-center font-display text-4xl text-brand-dark">{celebration.title}</h2>
                <p className="mt-3 text-center text-lg font-bold text-brand-dark/80">{celebration.message}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[28px] bg-brand-sun/25 p-4 text-center">
                    <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-dark/70">Estrelinhas</p>
                    <p className="mt-2 font-display text-4xl text-brand-dark">+{celebration.stars}</p>
                  </div>
                  <div className="rounded-[28px] bg-brand-purple/15 p-4 text-center">
                    <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-dark/70">XP ganho</p>
                    <p className="mt-2 font-display text-4xl text-brand-dark">+{celebration.xp}</p>
                  </div>
                </div>
                {celebration.streak && (
                  <div className="mt-3 rounded-[28px] bg-brand-coral/12 p-4 text-center">
                    <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-dark/70">Sequência acesa</p>
                    <p className="mt-2 font-display text-3xl text-brand-dark">{celebration.streak} dias 🔥</p>
                  </div>
                )}
                {celebration.newAchievements.length > 0 && (
                  <div className="mt-4 rounded-[28px] bg-white/70 p-4">
                    <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-dark/70">Conquista desbloqueada</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {celebration.newAchievements.map((achievementId) => {
                        const achievement = ACHIEVEMENTS.find((item) => item.id === achievementId)
                        return (
                          <div key={achievementId} className="rounded-full bg-brand-sun/35 px-4 py-2 text-sm font-extrabold text-brand-dark">
                            {achievement?.icon} {achievement?.title}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
                {celebration.levelUp && (
                  <div className="mt-4 rounded-[28px] bg-brand-grass/20 p-4 text-center font-extrabold text-brand-dark">
                    Nível novo desbloqueado! Carlos Henrique ficou ainda mais corajoso.
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleCelebrationAction}
                  className="mt-6 min-h-14 w-full rounded-full bg-brand-coral px-6 py-3 text-base font-extrabold text-white shadow-coral transition hover:scale-[1.02] active:scale-95"
                >
                  {celebration.mode === 'exercise'
                    ? celebration.nextExerciseId
                      ? 'Próximo exercício'
                      : 'Encerrar missão'
                    : celebration.programCompleted
                      ? 'Voltar ao mapa lendário'
                      : 'Voltar ao mapa'}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>
    )
  }

  return (
    <motion.section
      className={`relative min-h-screen overflow-hidden bg-gradient-to-br ${exercise.color} px-4 pb-10 pt-6 text-white sm:px-6`}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
    >
      <StarRain active={Boolean(celebration)} />
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              playClick()
              onExitExercise()
            }}
            className="min-h-14 rounded-full bg-white/16 px-5 py-3 text-base font-extrabold text-white backdrop-blur-md transition hover:scale-[1.02] active:scale-95"
          >
            Voltar à missão
          </button>
          <button
            type="button"
            onClick={() => setTipOpen(true)}
            className="min-h-14 rounded-full bg-white/16 px-5 py-3 text-base font-extrabold text-white backdrop-blur-md transition hover:scale-[1.02] active:scale-95"
          >
            👨‍👩‍👦 Dica para os pais
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <div className="text-center">
              <motion.div
                className="mx-auto mb-4 text-7xl"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
              >
                {exercise.emoji}
              </motion.div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-white/80">Exercício ativo</p>
              <h1 className="mt-2 font-display text-5xl leading-tight">{exercise.title}</h1>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {exercise.instructions.map((_, index) => (
                <div
                  key={index}
                  className={`flex min-h-14 items-center justify-center rounded-full border text-lg font-extrabold ${
                    index < stepIndex
                      ? 'border-white/0 bg-white text-brand-dark'
                      : index === stepIndex
                        ? 'border-white bg-brand-sun text-brand-dark'
                        : 'border-white/35 bg-white/10'
                  }`}
                >
                  {index + 1}
                </div>
              ))}
            </div>

            <motion.div
              key={`${exercise.id}-${stepIndex}`}
              className="rounded-[36px] border border-white/80 bg-[#fff8f0] p-6 text-[#1A1A2E] shadow-coral"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={cardSpring}
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-coral">
                Passo {stepIndex + 1} de {exercise.instructions.length}
              </p>
              <p className="mt-4 text-[22px] font-extrabold leading-snug">{currentStep?.text}</p>
              <div className="mt-6">
                <ProgressBar
                  value={stepIndex + 1}
                  max={exercise.instructions.length}
                  label="Caminho do exercício"
                  helper={`${stepIndex + 1}/${exercise.instructions.length}`}
                  barClassName="from-brand-coral to-brand-sun"
                />
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleAdvance(true)}
                  className="min-h-14 rounded-full bg-brand-sun px-5 py-3 text-base font-extrabold text-brand-dark shadow-sun transition hover:scale-[1.02] active:scale-95"
                >
                  Descanso do Carlos
                </button>
                <motion.button
                  type="button"
                  onClick={() => handleAdvance(false)}
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 0.4 }}
                  className="min-h-14 rounded-full bg-brand-coral px-5 py-3 text-base font-extrabold text-white shadow-coral transition hover:scale-[1.02] active:scale-95"
                >
                  Próximo
                </motion.button>
              </div>
              <button
                type="button"
                onClick={handleRestartExercise}
                className="mt-3 min-h-14 w-full rounded-full border-2 border-[#1A1A2E]/12 bg-white px-5 py-3 text-base font-extrabold text-[#1A1A2E] transition hover:scale-[1.01] active:scale-95"
              >
                Recomeçar exercício do início
              </button>
              {restMoments > 0 && (
                <div className="mt-4 rounded-[24px] bg-sky-100 p-4 text-sm font-bold text-[#1A1A2E]">
                  Você pausou {restMoments} vez(es) e tudo bem. O mais importante é seguir com calma.
                </div>
              )}
            </motion.div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[36px] border border-white/80 bg-[#fff8f0] p-6 text-[#1A1A2E] shadow-sky">
              <Timer duration={stepDuration} remaining={timer.remaining} isRunning={timer.isRunning} onTogglePause={timer.toggle} />
            </div>

            <div className="rounded-[36px] border border-white/80 bg-[#fff8f0] p-6 text-[#1A1A2E] shadow-sky">
              <div className="mx-auto w-fit rounded-full bg-brand-sun/35 p-4">
                <Hero mood="happy" className="h-[150px] w-[96px]" />
              </div>
              <p className="mt-4 text-center text-xs font-extrabold uppercase tracking-[0.18em] text-brand-purple">Carlos Henrique</p>
              <h2 className="mt-4 text-center font-display text-3xl">Missão guiada</h2>
              <p className="mt-2 text-center text-base font-bold text-brand-dark/75">
                Cada passo pode ser lido por um adulto em voz calma. Se precisar, o botão de descanso ajuda o Carlos a seguir no próprio ritmo.
              </p>
              <div className="mt-5 grid gap-3">
                <div className="rounded-[24px] bg-white/70 p-4">
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-dark/70">Recompensa do exercício</p>
                  <p className="mt-2 font-display text-3xl text-brand-dark">
                    +{exercise.stars} ⭐ • +{exercise.xp} XP
                  </p>
                </div>
                <div className="rounded-[24px] bg-brand-purple/10 p-4">
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-dark/70">Mensagem de chegada</p>
                  <p className="mt-2 text-base font-bold text-brand-dark/75">{exercise.completionMessage}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal open={tipOpen} title="Dica para os pais" onClose={() => setTipOpen(false)}>
        <div className="rounded-[24px] bg-sky-100 p-4 text-[#1A1A2E]">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-purple">Dica prática</p>
          <p className="mt-2 text-base font-bold text-[#1A1A2E]">{exercise.tip}</p>
        </div>
        <div className="rounded-[24px] bg-amber-100 p-4 text-[#1A1A2E]">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-coral">Orientação importante</p>
          <p className="mt-2 text-base font-bold text-[#1A1A2E]">{exercise.parentNote}</p>
        </div>
      </Modal>

      <AnimatePresence>
        {celebration && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center bg-brand-dark/60 p-4 sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="glass-panel relative w-full max-w-xl rounded-[36px] border border-white/60 p-6 shadow-coral"
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
            >
              <div className="mx-auto w-fit rounded-full bg-brand-sun/40 p-4">
                <Hero mood="excited" className="h-[140px] w-[90px]" />
              </div>
              <p className="mt-4 text-center text-xs font-extrabold uppercase tracking-[0.18em] text-brand-purple">Carlos Henrique</p>
              <h2 className="mt-4 text-center font-display text-4xl text-brand-dark">{celebration.title}</h2>
              <p className="mt-3 text-center text-lg font-bold text-brand-dark/80">{celebration.message}</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[28px] bg-brand-sun/25 p-4 text-center">
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-dark/70">Estrelinhas</p>
                  <p className="mt-2 font-display text-4xl text-brand-dark">+{celebration.stars}</p>
                </div>
                <div className="rounded-[28px] bg-brand-purple/15 p-4 text-center">
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-dark/70">XP ganho</p>
                  <p className="mt-2 font-display text-4xl text-brand-dark">+{celebration.xp}</p>
                </div>
              </div>
              {celebration.newAchievements.length > 0 && (
                <div className="mt-4 rounded-[28px] bg-white/70 p-4">
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-dark/70">Conquista desbloqueada</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {celebration.newAchievements.map((achievementId) => {
                      const achievement = ACHIEVEMENTS.find((item) => item.id === achievementId)
                      return (
                        <div key={achievementId} className="rounded-full bg-brand-sun/35 px-4 py-2 text-sm font-extrabold text-brand-dark">
                          {achievement?.icon} {achievement?.title}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
              {celebration.streak && (
                <div className="mt-4 rounded-[28px] bg-brand-coral/12 p-4 text-center font-extrabold text-brand-dark">
                  Sequência atual: {celebration.streak} dias seguidos 🔥
                </div>
              )}
              {celebration.levelUp && (
                <div className="mt-4 rounded-[28px] bg-brand-grass/20 p-4 text-center font-extrabold text-brand-dark">
                  Nível novo desbloqueado! Carlos Henrique ficou ainda mais radiante.
                </div>
              )}
              <button
                type="button"
                onClick={handleCelebrationAction}
                className="mt-6 min-h-14 w-full rounded-full bg-brand-coral px-6 py-3 text-base font-extrabold text-white shadow-coral transition hover:scale-[1.02] active:scale-95"
              >
                {celebration.mode === 'exercise'
                  ? celebration.nextExerciseId
                    ? 'Próximo exercício'
                    : 'Encerrar missão'
                  : celebration.programCompleted
                    ? 'Voltar ao mapa lendário'
                    : 'Voltar ao mapa'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}
