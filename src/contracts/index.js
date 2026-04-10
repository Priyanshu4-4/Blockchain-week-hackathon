import { ethers } from "ethers"

// ✅ paste your deployed address here
export const CONTRACT_ADDRESS = "0xFB8E07789AFacF0d80284d19741e8afF9E3fde15"

// ✅ paste full ABI from Remix here
export const ABI = [
  {
    "inputs": [],
    "name": "checkIn",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "name": "lastCheckIn",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "name": "streaks",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
]
  // your ABI JSON goes here

// 🔌 helper to connect contract
export async function getContract() {
  if (!window.ethereum) {
    alert("Install MetaMask")
    return null
  }

  const provider = new ethers.BrowserProvider(window.ethereum)
  const signer = await provider.getSigner()

  const contract = new ethers.Contract(
    CONTRACT_ADDRESS,
    ABI,
    signer
  )

  return contract
}