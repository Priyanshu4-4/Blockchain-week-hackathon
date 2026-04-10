import { useParams, Link } from 'react-router-dom'
import { useHabits } from '../context/HabitContext'

function HabitDetail() {
  const { habitId } = useParams()
  const { habits, completeHabit } = useHabits()
  const habit = habits.find(h => h.id === habitId)

  if (!habit) {
    return (
      <main className="page page-detail">
        <section className="page-header">
          <div>
            <h1>Habit not found</h1>
            <p>The habit you're looking for doesn't exist.</p>
          </div>
          <Link to="/dashboard" className="secondary-button">
            Back to dashboard
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="page page-detail">
      <section className="page-header">
        <div>
          <h1>{habit.title}</h1>
          <p>Deep dive into your habit and improve your streak.</p>
        </div>
        <Link to="/dashboard" className="secondary-button">
          Back to dashboard
        </Link>
      </section>

      <section className="detail-card">
        <h2>Current status</h2>
        <dl>
          <dt>Current streak</dt>
          <dd>{habit.streak} days</dd>
          <dt>Completed sessions</dt>
          <dd>{Math.floor(habit.progress / 10)}</dd>
          <dt>Reward progress</dt>
          <dd>{habit.progress}%</dd>
          <dt>Status</dt>
          <dd>{habit.completed ? 'Completed today' : 'Not completed today'}</dd>
        </dl>
        <button
          onClick={() => completeHabit(habit.id)}
          className={habit.completed ? 'secondary-button' : 'primary-button'}
        >
          {habit.completed ? 'Mark as incomplete' : 'Mark as complete'}
        </button>
      </section>
    </main>
  )
}

export default HabitDetail
