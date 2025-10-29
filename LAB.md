# LAB: Evidence Protection System — Step-by-step Walkthrough

This lab walks you through setting up the entire stack locally: Hardhat (local blockchain), IPFS (go-ipfs), FastAPI backend, and React frontend. Follow each step and capture screenshots at the indicated points for documentation.

## Prerequisites
- Node.js (16+), npm
- Python 3.10+
- Git
- go-ipfs (for IPFS daemon)
- Docker (optional, can run Postgres/IPFS in containers)
- MetaMask browser extension

---

## 1) Clone & prepare
```
# if you received this scaffold
unzip evidence-protection-system.zip
cd evidence-protection-system/contracts
npm install
```
**Screenshot 1:** show `npm install` finishing and node_modules present.

---

## 2) Start Hardhat node (local blockchain)
```
npx hardhat node
```
Leave this running. **Screenshot 2:** Hardhat node started and accounts listed.

---

## 3) Compile & deploy contract locally
```
npx hardhat compile
npx hardhat run scripts/deploy.js --network localhost
```
Copy the contract address printed. **Screenshot 3:** Deployment log with contract address.

---

## 4) Start IPFS daemon
Install and run `go-ipfs`:
```
ipfs init     # only first time
ipfs daemon
```
**Screenshot 4:** IPFS daemon running message.

---

## 5) Start backend
```
cd ../backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
**Screenshot 5:** FastAPI running with docs at http://127.0.0.1:8000/docs

---

## 6) Start frontend
```
cd ../frontend
npm install
npm run dev
```
Open the app in browser. **Screenshot 6:** Frontend UI showing upload form.

---

## 7) Register evidence (upload + on-chain)
1. In frontend, choose a file and click upload. The backend will add the file to IPFS and return CID + metadata hash.
2. Take the returned CID + metadata_hash and call the smart contract's `registerEvidence(cid, metadataHash)` using MetaMask/ethers.js (the frontend scaffold includes placeholders to implement this call).

**Note**: full on-chain call is not automated in the scaffold to avoid exposing keys. Use MetaMask + ethers.js.

**Screenshot 7:** IPFS CID returned and MetaMask transaction confirmation popup.

---

## 8) Verify evidence
To verify, compute SHA256 locally and compare with metadata stored in DB or IPFS. Use `getEvidence(evidenceId)` on the contract (evidenceId = keccak256(cid + metadataHashWithout0x))

---

## Helpful commands & tips
- Compute SHA256: `sha256sum file`
- Compute metadata hash with web3.js: `ethers.utils.keccak256(ethers.utils.toUtf8Bytes(jsonString))`
- If using Infura/Pinata, replace IPFS CLI call with their HTTP API and API keys.

---

## What to capture for the lab report
- Hardhat node with accounts
- Deployment log and contract address
- IPFS daemon running
- FastAPI docs endpoint showing the upload route
- Frontend upload flow and returned CID
- MetaMask tx confirmation and tx hash


Good luck. If you want, I can now:
- generate the contract ABI and populate frontend ABI
- update the frontend to call contract.registerEvidence automatically (requires contract address/ABI)
- create a Postgres + Docker setup for metadata persistence
