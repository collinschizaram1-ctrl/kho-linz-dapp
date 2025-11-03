# Base DApp — Full Starter (Hardhat backend + React frontend)

This package contains a complete DApp starter that targets **Base** (Optimism's Base network). It includes:
- A simple ERC-20 smart contract (`MyToken.sol`) with minting.
- Hardhat config and a deploy script to deploy the contract.
- A React (Vite) frontend that connects to MetaMask, displays the connected address, chain, and token balance, and allows token minting (if you hold the deployer key).

## What’s included
- `backend/` — Hardhat project (Solidity contract + deploy script)
- `frontend/` — React + Vite app (connect wallet with MetaMask + UI)
- `README.md` — this file

## Quick setup (local)
### Requirements
- Node.js (v18+ recommended)
- npm or yarn
- MetaMask extension for browser
- An RPC provider URL for Base testnet or mainnet (Alchemy/Infura or Base RPC)
- A deployer private key for deploying (only for deployment)

### Steps
1. Unzip: `unzip dapp_base.zip`
2. Backend (deploy contract)
   ```bash
   cd dapp_base/backend
   npm install
   # Set env vars (example):
   # export BASE_RPC="https://base-goerli.public-node.com"     # replace with a real RPC
   # export PRIVATE_KEY="0xYOUR_PRIVATE_KEY"
   npx hardhat run scripts/deploy.js --network base
   ```
   The deploy script will print the deployed contract address.

3. Frontend (run local dev server)
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```
   Open the dev URL (usually http://localhost:5173). Connect MetaMask (set to the Base network RPC you're using).

### Notes about Base network RPC
Use a reliable RPC endpoint. For Base testnet choose a public or provider RPC; for mainnet, use Alchemy/Infura/Your node. Add funds (test ETH) if using testnet.

## Customization ideas
- Replace `MyToken.sol` with your own contract
- Add frontend features: swap, NFT minting, on-chain data display
- Use thirdweb or other SDKs if you prefer an opinionated platform

---
This package is a starter. If you want I can deploy the contract for you or customize the UI further (themes, animations, more features).
