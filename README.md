# TraceChain

> Decentralized Provenance & Custodial Ledger on Avalanche.

[![License: MIT](https://img.shields.io/badge/License-MIT-00D2FF.svg)](https://opensource.org/licenses/MIT)
[![Solidity](https://img.shields.io/badge/Solidity-^0.8.24-363636?logo=solidity)](https://soliditylang.org/)
[![Avalanche](https://img.shields.io/badge/Avalanche-Fuji_Testnet-E84142?logo=avalanche&logoColor=white)](https://www.avax.network/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3-00D2FF?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Hardhat](https://img.shields.io/badge/Hardhat-2.19-FFF100?logo=hardhat&logoColor=black)](https://hardhat.org/)

---

## ⚡ Overview

**TraceChain** is a decentralized product traceability and digital custody tracking protocol engineered on the Avalanche blockchain. It assigns an immutable cryptographic identity and IPFS-pinned digital manifest to physical inventory lots at the point of manufacture.

Every subsequent custody handoff across global supply chains—manufacturers, cold-storage distribution hubs, logistics freight nodes, and end retailers—is recorded on-chain with verifiable timestamps, location checkpoints, and zero-trust authenticity proofs.

---

## ✨ Key Capabilities

- 🛡️ **Cryptographic Sealing** — Immutable on-chain digital identities backed by Avalanche C-Chain smart contracts.
- 🔍 **Zero-Trust Public Verification** — Instant authenticity checks via numeric token ID query, live optical camera scanner, or uploaded QR manifest images.
- 📦 **Autonomous Custody Chain** — Multi-sig and role-verified custodial transfers recorded with geographic checkpoint metadata.
- 🌐 **Decentralized IPFS Storage** — Regulatory compliance documents, lab test certificates, and batch media pinned permanently on Pinata IPFS.
- 📑 **High-Throughput Batch Ingestion** — Enterprise CSV manifest parsing and atomic lot onboarding for manufacturing runs.
- 📊 **Real-Time Analytics Dashboard** — Live blockchain indexing of total asset supply, verifications, custody hops, and anti-counterfeit anomaly heuristics.

---

## 🏗️ System Architecture

```
TraceChain/
├── contracts/               # Solidity Smart Contracts (ProductRegistry.sol)
├── scripts/                 # Hardhat deployment & role assignment scripts
├── backend/                 # Express.js REST API & IPFS Middleware
│   └── src/
│       ├── routes/          # Products, Stats, IPFS API endpoints
│       ├── services/        # Ethers.js contract & Pinata IPFS services
│       └── middleware/      # Error handlers, validators, security
└── frontend/                # React 18 + Vite Web3 Application
    └── src/
        ├── pages/           # Home, Verify, Register, Transfer, Batch, Dashboard
        ├── components/      # UI components, QR scanner, modals, lighting
        ├── hooks/           # Wagmi v2 & custom contract hooks
        └── utils/           # API client, toast notifications, formatting
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MetaMask or any Web3 EVM wallet
- Avalanche Fuji testnet AVAX (available free via [faucet.avax.network](https://faucet.avax.network/))

### 1. Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/tracechain.git
cd tracechain

# Install root dependencies
npm install

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install
cd ..
```

### 2. Configuration

Create `.env` files in root, `backend/`, and `frontend/`:

**Root `.env`**:
```env
AVALANCHE_RPC_URL=https://api.avax-test.network/ext/bc/C/rpc
PRIVATE_KEY=your_private_key_here
CONTRACT_ADDRESS=your_deployed_contract_address
```

**`backend/.env`**:
```env
PORT=5000
NODE_ENV=development
AVALANCHE_RPC_URL=https://api.avax-test.network/ext/bc/C/rpc
CONTRACT_ADDRESS=your_deployed_contract_address
PRIVATE_KEY=your_private_key_here
PINATA_JWT=your_pinata_jwt_here
IPFS_GATEWAY=https://gateway.pinata.cloud/ipfs
```

**`frontend/.env`**:
```env
VITE_API_URL=http://localhost:5000/api
VITE_CHAIN_ID=43113
VITE_CHAIN_NAME=Avalanche Fuji Testnet
VITE_RPC_URL=https://api.avax-test.network/ext/bc/C/rpc
VITE_CONTRACT_ADDRESS=your_deployed_contract_address
VITE_IPFS_GATEWAY=https://gateway.pinata.cloud/ipfs/
VITE_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

### 3. Deploy Smart Contracts

```bash
npx hardhat compile
npx hardhat run scripts/deploy.js --network fuji
```

### 4. Run Locally

```bash
# Terminal 1: Start Backend Server
cd backend
npm run dev

# Terminal 2: Start Frontend Application
cd frontend
npm run dev
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser.

---

## 📜 Smart Contract Reference

- **Contract**: `ProductRegistry.sol`
- **Network**: Avalanche Fuji Testnet (Chain ID: `43113`)
- **Key Functions**:
  - `registerProduct(string lotId, string productName, string origin, string ipfsHash)`
  - `transferCustody(uint256 productId, address newCustodian, string locationNote)`
  - `verifyProduct(uint256 productId)`
  - `getProduct(uint256 productId)`
  - `getCustodyHistory(uint256 productId)`
  - `getTotalProducts()`

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
