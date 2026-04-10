import { NavLink } from 'react-router-dom'

const links = [
  { label: 'Onboarding', to: '/' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Rewards', to: '/rewards' },
  { label: 'Leaderboard', to: '/leaderboard' },
]

function Navigation() {
  return (
    <nav className="sidebar-nav">
      <ul>
        {links.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} end className={({ isActive }) => (isActive ? 'active' : '')}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigation
