import { createContext, useContext, useState, useEffect } from 'react'

const HabitContext = createContext({})

export function useHabits() {
  return useContext(HabitContext)
}

export function HabitProvider({ children }) {

  // ✅ load from localStorage
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("habits")
    return saved ? JSON.parse(saved) : [
      { id: 'habit-1', title: 'Morning journaling', progress: 65, streak: 4, completed: false },
      { id: 'habit-2', title: 'Read blockchain news', progress: 45, streak: 2, completed: false },
      { id: 'habit-3', title: 'Daily workout', progress: 30, streak: 1, completed: false },
    ]
  })

  // ✅ save to localStorage whenever habits change
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits))
  }, [habits])

  // ✅ improved completeHabit (adds streak logic)
  const completeHabit = (habitId) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === habitId) {
        const isNowCompleted = !habit.completed

        return {
          ...habit,
          completed: isNowCompleted,
          progress: isNowCompleted ? habit.progress + 10 : habit.progress - 10,
          streak: isNowCompleted ? habit.streak + 1 : Math.max(habit.streak - 1, 0)
        }
      }
      return habit
    }))
  }

  const addHabit = (title) => {
    const newHabit = {
      id: `habit-${Date.now()}`,
      title,
      progress: 0,
      streak: 0,
      completed: false
    }
    setHabits(prev => [...prev, newHabit])
  }

  return (
    <HabitContext.Provider value={{ habits, completeHabit, addHabit }}>
      {children}
    </HabitContext.Provider>
  )
}