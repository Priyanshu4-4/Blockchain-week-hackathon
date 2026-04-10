import { Link } from 'react-router-dom'
import { useHabits } from '../../context/HabitContext'

function HabitCard({ habit }) {
  const { completeHabit } = useHabits()

  return (
    <article className={`card card-habit ${habit.completed ? 'completed' : ''}`}>
      <h3>{habit.title}</h3>
      <div className="habit-meta">
        <span>Progress: {habit.progress}%</span>
        <span>Streak: {habit.streak} days</span>
      </div>
      <div className="habit-actions">
        <button
          onClick={() => completeHabit(habit.id)}
          className={habit.completed ? 'secondary-button' : 'primary-button'}
        >
          {habit.completed ? 'Mark Incomplete' : 'Mark Complete'}
        </button>
        <Link to={`/habit/${habit.id}`} className="secondary-button">
          View details
        </Link>
      </div>
    </article>
  )
}

export default HabitCard
