function Rewards() {
  const rewards = [
    { id: 'reward-1', title: 'Energy Boost', description: 'Redeem for extra habit slots', status: 'Available' },
    { id: 'reward-2', title: 'NFT Badge', description: 'Earn after 7-day streak', status: 'Locked' },
    { id: 'reward-3', title: 'Gas rebate', description: 'Save on your next transaction', status: 'Available' },
  ]

  return (
    <main className="page page-rewards">
      <section className="page-header">
        <div>
          <h1>Rewards</h1>
          <p>Claim on-chain rewards for your habit streaks.</p>
        </div>
      </section>

      <section className="grid cards-grid">
        {rewards.map((reward) => (
          <article key={reward.id} className="card card-small">
            <h3>{reward.title}</h3>
            <p>{reward.description}</p>
            <span className={`badge ${reward.status === 'Available' ? 'badge-success' : 'badge-muted'}`}>
              {reward.status}
            </span>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Rewards
