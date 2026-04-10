import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { WalletProvider } from './context/WalletContext'
import { HabitProvider } from './context/HabitContext'
import Layout from './components/layout/Layout'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import HabitDetail from './pages/HabitDetail'
import Rewards from './pages/Rewards'
import Leaderboard from './pages/Leaderboard'
import './App.css'

function App() {
  return (
    <WalletProvider>
      <HabitProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Onboarding />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="habit/:habitId" element={<HabitDetail />} />
              <Route path="rewards" element={<Rewards />} />
              <Route path="leaderboard" element={<Leaderboard />} />
              <Route path="*" element={<Navigate replace to="/" />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </HabitProvider>
    </WalletProvider>
  )
}

export default App
