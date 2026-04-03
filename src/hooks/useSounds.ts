import { useRef } from 'react'

const useAudioContext = () => {
  const contextRef = useRef<AudioContext | null>(null)

  const getContext = () => {
    if (!contextRef.current) {
      const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AudioContextClass) {
        return null
      }
      contextRef.current = new AudioContextClass()
    }

    if (contextRef.current.state === 'suspended') {
      void contextRef.current.resume()
    }

    return contextRef.current
  }

  return getContext
}

export const useSounds = () => {
  const getContext = useAudioContext()

  const playSequence = (notes: Array<{ frequency: number; duration: number; gain?: number }>) => {
    const context = getContext()

    if (!context) {
      return
    }

    let offset = 0

    notes.forEach((note) => {
      const oscillator = context.createOscillator()
      const gainNode = context.createGain()
      const start = context.currentTime + offset
      const end = start + note.duration

      oscillator.type = 'sine'
      oscillator.frequency.setValueAtTime(note.frequency, start)
      gainNode.gain.setValueAtTime(note.gain ?? 0.06, start)
      gainNode.gain.exponentialRampToValueAtTime(0.001, end)
      oscillator.connect(gainNode)
      gainNode.connect(context.destination)
      oscillator.start(start)
      oscillator.stop(end)
      offset += note.duration
    })
  }

  return {
    playSuccess: () =>
      playSequence([
        { frequency: 329.63, duration: 0.1, gain: 0.05 },
        { frequency: 392, duration: 0.1, gain: 0.05 },
        { frequency: 523.25, duration: 0.18, gain: 0.07 },
      ]),
    playCoin: () =>
      playSequence([
        { frequency: 880, duration: 0.08, gain: 0.05 },
        { frequency: 1174.66, duration: 0.14, gain: 0.06 },
      ]),
    playLevelUp: () =>
      playSequence([
        { frequency: 392, duration: 0.12, gain: 0.06 },
        { frequency: 523.25, duration: 0.12, gain: 0.06 },
        { frequency: 659.25, duration: 0.2, gain: 0.08 },
      ]),
    playClick: () => playSequence([{ frequency: 620, duration: 0.06, gain: 0.04 }]),
  }
}
