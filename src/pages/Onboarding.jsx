import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { connectWallet } from "../utils/connectWallet"

function Onboarding() {
  const [address, setAddress] = useState(null)
  const navigate = useNavigate()

  const handleConnect = async () => {
    const wallet = await connectWallet()
    if (wallet) {
      setAddress(wallet.address)

      // store globally (temporary)
      localStorage.setItem("wallet", wallet.address)

      navigate("/dashboard")
    }
  }

  return (
    <main className="page page-onboarding">
      <section className="hero-card">
        <h1>Welcome to HabitChain</h1>
        <p>Build better habits with Web3 rewards.</p>
      </section>

      <section className="hero-card hero-details">
        <h2>Connect Wallet</h2>
        <button onClick={handleConnect} className="primary-button">
          Connect MetaMask
        </button>

        {address && <p>Connected: {address}</p>}
      </section>
    </main>
  )
}

export default Onboarding