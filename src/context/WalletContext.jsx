import { createContext } from 'react'
import useWallet from '../hooks/useWallet'

export const WalletContext = createContext({})

export function WalletProvider({ children }) {
  const wallet = useWallet()

  return <WalletContext.Provider value={wallet}>{children}</WalletContext.Provider>
}
