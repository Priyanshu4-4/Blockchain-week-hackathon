const leaderboard = [
  { rank: 1, name: 'Asha', score: 3400 },
  { rank: 2, name: 'Dev', score: 2920 },
  { rank: 3, name: 'Nina', score: 2700 },
  { rank: 4, name: 'Ravi', score: 2480 },
]

function Leaderboard() {
  return (
    <main className="page page-leaderboard">
      <section className="page-header">
        <div>
          <h1>Leaderboard</h1>
          <p>Track top habit achievers in the HabitChain community.</p>
        </div>
      </section>

      <section className="leaderboard-card">
        <ol>
          {leaderboard.map((entry) => (
            <li key={entry.rank}>
              <span>{entry.rank}</span>
              <div>
                <strong>{entry.name}</strong>
                <small>{entry.score} pts</small>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  )
}

export default Leaderboard
