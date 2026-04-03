import { useEffect, useRef, useState } from 'react'

interface UseTimerOptions {
  duration: number
  autoStart?: boolean
  onComplete?: () => void
}

export const useTimer = ({ duration, autoStart = true, onComplete }: UseTimerOptions) => {
  const [remaining, setRemaining] = useState(duration)
  const [isRunning, setIsRunning] = useState(autoStart)
  const completeRef = useRef(onComplete)

  useEffect(() => {
    completeRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    setRemaining(duration)
    setIsRunning(autoStart)
  }, [duration, autoStart])

  useEffect(() => {
    if (!isRunning) {
      return
    }

    if (remaining <= 0) {
      completeRef.current?.()
      return
    }

    const interval = window.setInterval(() => {
      setRemaining((current) => {
        if (current <= 1) {
          window.clearInterval(interval)
          return 0
        }
        return current - 1
      })
    }, 1000)

    return () => window.clearInterval(interval)
  }, [isRunning, remaining])

  const restart = (nextDuration = duration) => {
    setRemaining(nextDuration)
    setIsRunning(true)
  }

  return {
    remaining,
    isRunning,
    progress: duration === 0 ? 1 : 1 - remaining / duration,
    pause: () => setIsRunning(false),
    resume: () => setIsRunning(true),
    toggle: () => setIsRunning((current) => !current),
    restart,
  }
}
