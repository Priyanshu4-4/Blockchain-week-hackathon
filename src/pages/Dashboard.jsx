import { useState } from 'react'
import { useHabits } from '../context/HabitContext'
import HabitCard from '../components/habit/HabitCard'
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

function Dashboard() {
  const { habits, addHabit } = useHabits()
  const [newHabitTitle, setNewHabitTitle] = useState('')

  const handleAddHabit = (e) => {
    e.preventDefault()
    if (newHabitTitle.trim()) {
      addHabit(newHabitTitle.trim())
      setNewHabitTitle('')
    }
  }

  const navigate = useNavigate()

useEffect(() => {
  const wallet = localStorage.getItem("wallet")
  if (!wallet) {
    navigate("/")
  }
}, [])
  return (
    <main className="page page-dashboard">
      <section className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Your active habits and progress summary.</p>
        </div>
      </section>

      <section className="grid cards-grid">
        {habits.map((habit) => (
          <HabitCard key={habit.id} habit={habit} />
        ))}

        <form onSubmit={handleAddHabit} className="card card-habit">
          <h3>Add new habit</h3>
          <input
            type="text"
            value={newHabitTitle}
            onChange={(e) => setNewHabitTitle(e.target.value)}
            placeholder="Enter habit name..."
            className="habit-input"
          />
          <button type="submit" className="primary-button">
            Add Habit
          </button>
        </form>
      </section>
    </main>
  )
}
const wallet = localStorage.getItem("wallet")
export default Dashboard
