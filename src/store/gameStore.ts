import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { dailyPlan } from '../data/exercises'
import { getLevelFromXp, getLocalDateKey, getTodayExercises, getWeekRange, unique, daysBetween } from '../utils/game'

interface DayProgressEntry {
  date: string
  exercises: string[]
  completed: boolean
}

interface GameState {
  currentDay: number
  stars: number
  xp: number
  level: number
  streak: number
  completedDays: number[]
  completedExercises: Record<string, string[]>
  unlockedAchievements: string[]
  todayExercises: string[]
  todayCompleted: string[]
  dayProgress: Record<number, DayProgressEntry>
  lastSessionDate: string | null
  programCompleted: boolean
  completeExercise: (id: string) => void
  completeDay: () => void
  resetTodayChallenges: () => void
  unlockAchievement: (id: string) => void
  resetProgress: () => void
}

const initialState = (): Omit<
  GameState,
  'completeExercise' | 'completeDay' | 'resetTodayChallenges' | 'unlockAchievement' | 'resetProgress'
> => ({
  currentDay: 1,
  stars: 0,
  xp: 0,
  level: 1,
  streak: 0,
  completedDays: [],
  completedExercises: {},
  unlockedAchievements: [],
  todayExercises: dailyPlan[1],
  todayCompleted: [],
  dayProgress: {},
  lastSessionDate: null,
  programCompleted: false,
})

const getExerciseCompletions = (dayProgress: Record<number, DayProgressEntry>, exerciseId: string) =>
  Object.values(dayProgress).reduce((count, day) => count + (day.exercises.includes(exerciseId) ? 1 : 0), 0)

const getStoryCount = (dayProgress: Record<number, DayProgressEntry>) =>
  Object.values(dayProgress).reduce((count, day) => {
    return count + day.exercises.filter((exerciseId) => ['daily_story', 'image_sentences', 'questions'].includes(exerciseId)).length
  }, 0)

const evaluateAchievements = (state: Pick<GameState, 'completedDays' | 'dayProgress' | 'streak' | 'programCompleted'>) => {
  const unlocked = new Set<string>()

  if (Object.values(state.dayProgress).some((day) => day.exercises.length > 0)) {
    unlocked.add('first_day')
  }

  if (state.streak >= 3) {
    unlocked.add('three_streak')
  }

  if ([1, 2, 3, 4, 5, 6, 7].every((day) => state.completedDays.includes(day))) {
    unlocked.add('week_1')
  }

  if ([8, 9, 10, 11, 12, 13, 14].every((day) => state.completedDays.includes(day))) {
    unlocked.add('week_2')
  }

  if ([15, 16, 17, 18, 19, 20, 21].every((day) => state.completedDays.includes(day))) {
    unlocked.add('week_3')
  }

  if (state.programCompleted || state.completedDays.length >= 30) {
    unlocked.add('week_4')
  }

  if (getExerciseCompletions(state.dayProgress, 'breathing') >= 10) {
    unlocked.add('calm_breath')
  }

  if (getExerciseCompletions(state.dayProgress, 'singing') >= 1) {
    unlocked.add('singer')
  }

  if (getStoryCount(state.dayProgress) >= 7) {
    unlocked.add('story_teller')
  }

  return Array.from(unlocked)
}

const buildCompletedExercises = (dayProgress: Record<number, DayProgressEntry>) => {
  const completedExercises: Record<string, string[]> = {}

  Object.values(dayProgress).forEach((day) => {
    completedExercises[day.date] = unique([...(completedExercises[day.date] ?? []), ...day.exercises])
  })

  return completedExercises
}

const deriveStateFromDayProgress = (
  dayProgressSource: Record<number, DayProgressEntry>,
): Omit<GameState, 'completeExercise' | 'completeDay' | 'resetTodayChallenges' | 'unlockAchievement' | 'resetProgress'> => {
  const normalizedEntries = Object.entries(dayProgressSource)
    .map(([day, entry]) => ({
      day: Number(day),
      entry: {
        ...entry,
        exercises: unique(entry.exercises),
      },
    }))
    .sort((left, right) => left.day - right.day)

  const normalizedDayProgress = Object.fromEntries(
    normalizedEntries.map(({ day, entry }) => [day, entry]),
  ) as Record<number, DayProgressEntry>

  const completedDays: number[] = []
  let stars = 0
  let xp = 0
  let streak = 0
  let lastCompletedDate: string | null = null

  normalizedEntries.forEach(({ day, entry }) => {
    stars += entry.exercises.length * 10
    xp += entry.exercises.length * 20

    if (!entry.completed) {
      return
    }

    completedDays.push(day)
    xp += 50

    streak = lastCompletedDate && daysBetween(entry.date, lastCompletedDate) === 1 ? streak + 1 : 1

    if (streak % 3 === 0) {
      stars += 25
    }

    const week = day <= 7 ? 1 : day <= 14 ? 2 : day <= 21 ? 3 : 4
    const [weekStart, weekEnd] = getWeekRange(week as 1 | 2 | 3 | 4)
    const completedWeek = Array.from({ length: weekEnd - weekStart + 1 }, (_, index) => weekStart + index).every((weekDay) =>
      completedDays.includes(weekDay),
    )

    if (completedWeek) {
      stars += 50
    }

    lastCompletedDate = entry.date
  })

  const inProgressDay = normalizedEntries.find(({ entry }) => !entry.completed)
  const programCompleted = completedDays.includes(30) && normalizedDayProgress[30]?.completed === true

  let currentDay = 1
  let todayCompleted: string[] = []

  if (inProgressDay) {
    currentDay = inProgressDay.day
    todayCompleted = inProgressDay.entry.exercises
  } else if (programCompleted) {
    currentDay = 30
    todayCompleted = normalizedDayProgress[30]?.exercises ?? []
  } else {
    const lastCompletedDay = completedDays[completedDays.length - 1] ?? 0
    currentDay = Math.min(30, lastCompletedDay + 1)
  }

  return {
    currentDay,
    stars,
    xp,
    level: getLevelFromXp(xp),
    streak,
    completedDays,
    completedExercises: buildCompletedExercises(normalizedDayProgress),
    unlockedAchievements: unique(
      evaluateAchievements({
        completedDays,
        dayProgress: normalizedDayProgress,
        streak,
        programCompleted,
      }),
    ),
    todayExercises: getTodayExercises(currentDay),
    todayCompleted,
    dayProgress: normalizedDayProgress,
    lastSessionDate: lastCompletedDate,
    programCompleted,
  }
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...initialState(),
      completeExercise: (id) => {
        const state = get()

        if (state.programCompleted || state.todayCompleted.includes(id)) {
          return
        }

        const todayKey = getLocalDateKey()
        const previousDateExercises = state.completedExercises[todayKey] ?? []
        const nextTodayCompleted = unique([...state.todayCompleted, id])
        const nextDayProgress = {
          ...state.dayProgress,
          [state.currentDay]: {
            date: todayKey,
            exercises: unique([...(state.dayProgress[state.currentDay]?.exercises ?? []), id]),
            completed: state.completedDays.includes(state.currentDay),
          },
        }
        const exerciseReward = 10
        const xpReward = 20
        const nextXp = state.xp + xpReward
        const nextLevel = getLevelFromXp(nextXp)
        const unlockedAchievements = unique([
          ...state.unlockedAchievements,
          ...evaluateAchievements({
            completedDays: state.completedDays,
            dayProgress: nextDayProgress,
            streak: state.streak,
            programCompleted: state.programCompleted,
          }),
        ])

        set({
          stars: state.stars + exerciseReward,
          xp: nextXp,
          level: nextLevel,
          todayCompleted: nextTodayCompleted,
          completedExercises: {
            ...state.completedExercises,
            [todayKey]: unique([...previousDateExercises, id]),
          },
          dayProgress: nextDayProgress,
          unlockedAchievements,
        })
      },
      completeDay: () => {
        const state = get()

        if (state.completedDays.includes(state.currentDay) || state.todayCompleted.length < state.todayExercises.length) {
          return
        }

        const todayKey = getLocalDateKey()
        const nextCompletedDays = unique([...state.completedDays, state.currentDay]).sort((a, b) => a - b)
        const streak =
          state.lastSessionDate && daysBetween(todayKey, state.lastSessionDate) === 1 ? state.streak + 1 : 1

        let starsReward = state.stars
        let xpReward = state.xp + 50

        if (streak > 0 && streak % 3 === 0) {
          starsReward += 25
        }

        const week = state.currentDay <= 7 ? 1 : state.currentDay <= 14 ? 2 : state.currentDay <= 21 ? 3 : 4
        const [weekStart, weekEnd] = getWeekRange(week as 1 | 2 | 3 | 4)
        const completedWeek = Array.from({ length: weekEnd - weekStart + 1 }, (_, index) => weekStart + index).every((day) =>
          nextCompletedDays.includes(day),
        )

        if (completedWeek) {
          starsReward += 50
        }

        const programCompleted = state.currentDay >= 30
        const nextDay = programCompleted ? 30 : state.currentDay + 1
        const nextXp = xpReward
        const nextLevel = getLevelFromXp(nextXp)
        const nextDayProgress = {
          ...state.dayProgress,
          [state.currentDay]: {
            date: todayKey,
            exercises: unique(state.todayCompleted),
            completed: true,
          },
        }
        const unlockedAchievements = unique([
          ...state.unlockedAchievements,
          ...evaluateAchievements({
            completedDays: nextCompletedDays,
            dayProgress: nextDayProgress,
            streak,
            programCompleted,
          }),
        ])

        set({
          completedDays: nextCompletedDays,
          streak,
          stars: starsReward,
          xp: nextXp,
          level: nextLevel,
          lastSessionDate: todayKey,
          todayCompleted: programCompleted ? state.todayCompleted : [],
          todayExercises: getTodayExercises(nextDay),
          currentDay: nextDay,
          programCompleted,
          dayProgress: nextDayProgress,
          unlockedAchievements,
        })
      },
      resetTodayChallenges: () => {
        const state = get()
        const nextDayProgress = { ...state.dayProgress }

        delete nextDayProgress[state.currentDay]

        set(deriveStateFromDayProgress(nextDayProgress))
      },
      unlockAchievement: (id) => {
        const state = get()

        if (state.unlockedAchievements.includes(id)) {
          return
        }

        set({
          unlockedAchievements: [...state.unlockedAchievements, id],
        })
      },
      resetProgress: () => {
        set(initialState())
      },
    }),
    {
      name: 'fala-carlos-state',
      storage: createJSONStorage(() => localStorage),
      version: 1,
      merge: (persistedState, currentState) => {
        const merged = { ...currentState, ...(persistedState as Partial<GameState>) }
        return {
          ...merged,
          todayExercises: getTodayExercises(merged.currentDay),
          todayCompleted: merged.completedDays.includes(merged.currentDay) && !merged.programCompleted ? [] : merged.todayCompleted,
          level: getLevelFromXp(merged.xp),
        }
      },
    },
  ),
)
