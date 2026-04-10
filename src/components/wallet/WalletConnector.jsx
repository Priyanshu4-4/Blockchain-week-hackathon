import { useContext } from 'react'
import { WalletContext } from '../../context/WalletContext'

function WalletConnector() {
  const { connected, account, connectWallet, disconnectWallet } = useContext(WalletContext)

  if (connected) {
    return (
      <div className="wallet-box">
        <span>Connected</span>
        <strong>{account}</strong>
        <button className="secondary-button" onClick={disconnectWallet}>
          Disconnect
        </button>
      </div>
    )
  }

  return (
    <button className="primary-button" onClick={connectWallet}>
      Connect wallet
    </button>
  )
}

export default WalletConnector
