import { formatSeconds } from '../utils/game'

interface TimerProps {
  duration: number
  remaining: number
  isRunning: boolean
  onTogglePause: () => void
}

export const Timer = ({ duration, remaining, isRunning, onTogglePause }: TimerProps) => {
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const progress = duration === 0 ? 0 : remaining / duration
  const dashOffset = circumference * (1 - progress)

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <svg width="132" height="132" viewBox="0 0 132 132" className="-rotate-90">
          <circle cx="66" cy="66" r={radius} stroke="rgba(26,26,46,0.12)" strokeWidth="12" fill="none" />
          <circle
            cx="66"
            cy="66"
            r={radius}
            stroke="#FFD166"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#7B5EA7]">Passo</span>
          <span className="font-display text-3xl text-[#1A1A2E]">{formatSeconds(remaining)}</span>
        </div>
      </div>
      <button
        type="button"
        onClick={onTogglePause}
        className="min-h-14 rounded-full bg-[#1A1A2E] px-5 py-3 text-base font-extrabold text-white transition hover:scale-[1.02] active:scale-95"
      >
        {isRunning ? 'Pausar um pouco' : 'Continuar com calma'}
      </button>
    </div>
  )
}
