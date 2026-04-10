import { useState, useEffect } from 'react'

function useWallet() {
  const [connected, setConnected] = useState(false)
  const [account, setAccount] = useState('')

  useEffect(() => {
    const savedAccount = localStorage.getItem('habitChainAccount')
    if (savedAccount) {
      setConnected(true)
      setAccount(savedAccount)
    }
  }, [])

  const connectWallet = async () => {
    // Simulate wallet connection
    const mockAccount = `0x${Math.random().toString(16).substr(2, 40)}`
    setConnected(true)
    setAccount(mockAccount)
    localStorage.setItem('habitChainAccount', mockAccount)
  }

  const disconnectWallet = () => {
    setConnected(false)
    setAccount('')
    localStorage.removeItem('habitChainAccount')
  }

  return { connected, account, connectWallet, disconnectWallet }
}

export default useWallet
