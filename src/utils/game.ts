import { dailyPlan, LEVELS } from '../data/exercises'

export const getLocalDateKey = (date = new Date()) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export const daysBetween = (current: string, previous: string) => {
  const currentDate = new Date(`${current}T00:00:00`)
  const previousDate = new Date(`${previous}T00:00:00`)
  const diff = currentDate.getTime() - previousDate.getTime()

  return Math.round(diff / 86_400_000)
}

export const getDaysSince = (previous: string | null) => {
  if (!previous) {
    return 0
  }

  return Math.max(0, daysBetween(getLocalDateKey(), previous))
}

export const getLevelFromXp = (xp: number) => {
  let level = 1

  LEVELS.forEach((entry) => {
    if (xp >= entry.xp) {
      level = entry.level
    }
  })

  return level
}

export const getLevelMeta = (level: number) =>
  LEVELS.find((entry) => entry.level === level) ?? LEVELS[0]

export const getNextLevelMeta = (level: number) =>
  LEVELS.find((entry) => entry.level === level + 1) ?? LEVELS[LEVELS.length - 1]

export const formatSeconds = (seconds: number) => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${String(secs).padStart(2, '0')}`
}

export const clampDay = (day: number) => Math.max(1, Math.min(30, day))

export const getWeekForDay = (day: number) => {
  if (day <= 7) {
    return 1
  }
  if (day <= 14) {
    return 2
  }
  if (day <= 21) {
    return 3
  }
  return 4
}

export const getWeekRange = (week: 1 | 2 | 3 | 4) => {
  const ranges = {
    1: [1, 7],
    2: [8, 14],
    3: [15, 21],
    4: [22, 30],
  } as const

  return ranges[week]
}

export const getTodayExercises = (day: number) => dailyPlan[clampDay(day)] ?? dailyPlan[30]

export const unique = <T,>(items: T[]) => Array.from(new Set(items))
