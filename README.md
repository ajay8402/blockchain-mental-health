# Blockchain Drive

A decentralized file-storage application that combines **Ethereum blockchain** and **IPFS** to provide secure, user-controlled file management and access sharing.

## 🚀 Overview

Blockchain Drive allows users to securely upload and manage files using a decentralized architecture. Files are stored on **IPFS**, while their corresponding IPFS identifiers are recorded on the **Ethereum blockchain** through a Solidity smart contract.

The application uses blockchain-based permissions to allow users to **share and revoke access** to their files using Ethereum wallet addresses.

## ✨ Features

* 🔐 Decentralized file storage using IPFS
* ⛓️ Ethereum blockchain integration
* 👛 MetaMask wallet connectivity
* 📁 Upload and manage personal files
* 🔗 Store IPFS file references on the blockchain
* 👥 Share files with other Ethereum wallet addresses
* 🚫 Revoke previously granted access
* 🔒 Blockchain-based access control
* 💻 React-based user interface

## 🛠️ Technologies Used

| Technology   | Purpose                                   |
| ------------ | ----------------------------------------- |
| React.js     | Frontend development                      |
| Solidity     | Smart contract development                |
| Ethereum     | Decentralized blockchain                  |
| IPFS         | Decentralized file storage                |
| Ethers.js    | Blockchain interaction                    |
| MetaMask     | Wallet authentication                     |
| Tailwind CSS | UI styling                                |
| Truffle      | Smart contract development and deployment |

## 🏗️ Architecture

```text
                ┌──────────────┐
                │    User      │
                └──────┬───────┘
                       │
                       ▼
                ┌──────────────┐
                │ React.js UI  │
                └──────┬───────┘
                       │
             ┌─────────┴─────────┐
             ▼                   ▼
      ┌─────────────┐     ┌──────────────┐
      │    IPFS     │     │   Ethereum   │
      │ File Storage│     │ Smart Contract│
      └──────┬──────┘     └──────┬───────┘
             │                   │
             └─────────┬─────────┘
                       ▼
                ┌──────────────┐
                │ Ethers.js /  │
                │   MetaMask   │
                └──────────────┘
```

## 🔄 How It Works

1. The user connects their Ethereum wallet using MetaMask.
2. The user selects a file through the React frontend.
3. The file is uploaded to IPFS.
4. IPFS returns a unique **CID (Content Identifier)**.
5. The CID is recorded on the Ethereum blockchain through the smart contract.
6. Users can view and manage their stored files.
7. File access can be shared with another Ethereum wallet address.
8. The owner can revoke access whenever required.

## 📂 Project Structure

```text
blockchain-mental-health/
│
├── backend/
├── build/
├── contracts/
├── migrations/
├── test/
├── mental-health-frontend/
├── UploadSection.js
├── truffle-config.js
├── package.json
└── README.md
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/ajay8402/blockchain-mental-health.git
cd blockchain-mental-health
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development environment

Configure your Ethereum network and wallet according to the project configuration, then start the frontend application.

```bash
npm start
```

## 🔐 Security Concept

The project uses a decentralized architecture where the actual files are stored on IPFS rather than a traditional centralized server. The blockchain maintains the file references and access permissions, providing a transparent and tamper-resistant mechanism for managing file ownership and sharing.

## 🎯 Project Objective

The primary objective of Blockchain Drive is to demonstrate how **blockchain technology and decentralized storage can be combined to create a secure and user-controlled file-management system**, reducing dependence on centralized storage providers.

## 👨‍💻 Author

**Ajay G**

Computer Science & Engineering – Data Science

## 📜 License

This project is developed for educational and demonstration purposes.
