import { Outlet } from 'react-router-dom'
import Navigation from './Navigation'
import WalletConnector from '../wallet/WalletConnector'

function Layout() {
  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="brand">HabitChain</div>
        <Navigation />
      </aside>

      <div className="app-main">
        <header className="app-header">
          <div>
            <p className="eyebrow">Web3 habit tracker</p>
            <h1>HabitChain</h1>
          </div>
          <WalletConnector />
        </header>

        <section className="app-content">
          <Outlet />
        </section>
      </div>
    </div>
  )
}

export default Layout
