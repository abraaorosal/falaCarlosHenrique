import { AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Modal } from './components/Modal'
import { Navigation, type TabId } from './components/Navigation'
import { Exercise } from './pages/Exercise'
import { Home } from './pages/Home'
import { Progress } from './pages/Progress'
import { Rewards } from './pages/Rewards'
import { useGameStore } from './store/gameStore'

const App = () => {
  const [activeTab, setActiveTab] = useState<TabId>('map')
  const [activeExerciseId, setActiveExerciseId] = useState<string | null>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const { resetProgress, currentDay, lastSessionDate, completedDays } = useGameStore((state) => ({
    resetProgress: state.resetProgress,
    currentDay: state.currentDay,
    lastSessionDate: state.lastSessionDate,
    completedDays: state.completedDays,
  }))

  const openExercise = (exerciseId: string) => {
    setActiveTab('mission')
    setActiveExerciseId(exerciseId)
  }

  const closeExercise = () => {
    setActiveExerciseId(null)
    setActiveTab('mission')
  }

  const showNavigation = !activeExerciseId

  return (
    <div className="app-shell relative min-h-screen pb-24 text-brand-dark">
      {!activeExerciseId && (
        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          className="fixed left-4 top-4 z-40 min-h-14 rounded-full bg-white/88 px-5 py-3 text-base font-extrabold text-brand-dark shadow-sky backdrop-blur-md transition hover:scale-[1.02] active:scale-95"
        >
          ⚙️ Ajustes
        </button>
      )}

      <AnimatePresence mode="wait">
        {activeExerciseId ? (
          <Exercise
            key={`exercise-${activeExerciseId}`}
            activeExerciseId={activeExerciseId}
            onStartExercise={openExercise}
            onExitExercise={closeExercise}
            onReturnToMap={() => setActiveTab('map')}
          />
        ) : activeTab === 'map' ? (
          <Home key="map" onOpenMission={() => setActiveTab('mission')} onStartExercise={openExercise} />
        ) : activeTab === 'mission' ? (
          <Exercise
            key="mission"
            activeExerciseId={null}
            onStartExercise={openExercise}
            onExitExercise={closeExercise}
            onReturnToMap={() => setActiveTab('map')}
          />
        ) : activeTab === 'rewards' ? (
          <Rewards key="rewards" />
        ) : (
          <Progress key="progress" />
        )}
      </AnimatePresence>

      {showNavigation && <Navigation activeTab={activeTab} onChange={setActiveTab} />}

      <Modal open={settingsOpen} title="Ajustes do Fala Carlos" onClose={() => setSettingsOpen(false)}>
        <div className="rounded-[24px] bg-brand-sky/14 p-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-purple">Jornada atual</p>
          <p className="mt-2 text-base font-bold">Dia {currentDay} de 30 • {completedDays.length} dias completos</p>
          <p className="mt-1 text-sm font-bold text-brand-dark/70">
            Última sessão registrada: {lastSessionDate ?? 'ainda não iniciada'}
          </p>
        </div>
        <div className="rounded-[24px] bg-brand-sun/18 p-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-coral">Aviso importante</p>
          <p className="mt-2 text-base font-bold">
            Fala Carlos é um apoio doméstico divertido e não substitui avaliação nem acompanhamento fonoaudiológico.
          </p>
        </div>
        <div className="rounded-[24px] bg-white/70 p-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-dark/70">Se quiser recomeçar tudo</p>
          <p className="mt-2 text-base font-bold text-brand-dark/80">
            Isso apaga a jornada inteira salva neste aparelho. Para zerar só os desafios de hoje, use o botão na tela da missão.
          </p>
          <button
            type="button"
            onClick={() => {
              resetProgress()
              setActiveTab('map')
              setActiveExerciseId(null)
              setSettingsOpen(false)
            }}
            className="mt-4 min-h-14 rounded-full bg-brand-dark px-5 py-3 text-base font-extrabold text-white"
          >
            Zerar jornada inteira
          </button>
        </div>
      </Modal>
    </div>
  )
}

export default App
