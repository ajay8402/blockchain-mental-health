import React, { useState } from 'react';
import Web3 from 'web3';
import CryptoJS from 'crypto-js';
import axios from 'axios';
import contractABI from '../contracts/PatientAccessControl.json';
import './Patient.css';

const contractAddress = '0xdA4Ab072F46eD0D5A48BD6e3E1aDe35CbAA7E5d0'; // 🔁 Replace with your deployed contract address
const PINATA_JWT = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiJlZDM1Y2I1Zi1kMTUwLTRhYTktOWMxZi0zMjE2MGNlOWM1YWUiLCJlbWFpbCI6ImpyYWh1bG5haWR1QGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJwaW5fcG9saWN5Ijp7InJlZ2lvbnMiOlt7ImRlc2lyZWRSZXBsaWNhdGlvbkNvdW50IjoxLCJpZCI6IkZSQTEifSx7ImRlc2lyZWRSZXBsaWNhdGlvbkNvdW50IjoxLCJpZCI6Ik5ZQzEifV0sInZlcnNpb24iOjF9LCJtZmFfZW5hYmxlZCI6ZmFsc2UsInN0YXR1cyI6IkFDVElWRSJ9LCJhdXRoZW50aWNhdGlvblR5cGUiOiJzY29wZWRLZXkiLCJzY29wZWRLZXlLZXkiOiI0ZTE4Zjg2ODgyZGJmMDIyNDgxMiIsInNjb3BlZEtleVNlY3JldCI6IjlkODQ4YzQ5N2M1ZGI0MzNhZWRhNzk0MmVkMzMyMDE4ZTUxMGExOGZjYjI0NTEwN2MyZTc1NGFjMmYzMjE1OWYiLCJleHAiOjE3NzU3NTE0MDN9.yoFkDE7Fp14rpqjO1DtqAUq1csVAi63PUbXoD9AhE8U '; // 🔁 Replace with your actual JWT token from Pinata

const Patient = () => {
  const [account, setAccount] = useState('');
  const [file, setFile] = useState(null);
  const [ipfsHash, setIpfsHash] = useState('');
  const [uploading, setUploading] = useState(false);
  const [doctorAddress, setDoctorAddress] = useState('');
  
  // ✅ Connect MetaMask Wallet
  const connectWallet = async () => {
    if (window.ethereum) {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      setAccount(accounts[0]);
    } else {
      alert("MetaMask not detected!");
    }
  };

  // 📂 Handle File Selection
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setIpfsHash('');
  };

  // 📤 Upload File to IPFS & Blockchain
  const handleUpload = async () => {
    if (!file) return alert("Please select a file first.");
    setUploading(true);

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64Data = event.target.result;

      // 🔐 Encrypt the file
      const secretKey = 'Report';
      const encrypted = CryptoJS.AES.encrypt(base64Data, secretKey).toString();
      const encryptedBlob = new Blob([encrypted], { type: 'text/plain' });

      const formData = new FormData();
      formData.append('file', encryptedBlob, file.name + '.enc');

      try {
        const response = await axios.post("https://api.pinata.cloud/pinning/pinFileToIPFS", formData, {
          maxBodyLength: 'Infinity',
          headers: { Authorization: PINATA_JWT },
        });

        const ipfsHash = response.data.IpfsHash;
        setIpfsHash(ipfsHash);

        // ⛓️ Store hash on blockchain
        const web3 = new Web3(window.ethereum);
        const contract = new web3.eth.Contract(contractABI.abi, contractAddress);
        await contract.methods.storeFileHash(ipfsHash).send({ from: account });

        alert("✅ File encrypted, uploaded, and stored on blockchain.");
      } catch (err) {
        console.error("Upload failed:", err);
        alert("❌ Upload failed. See console.");
      } finally {
        setUploading(false);
      }
    };

    reader.readAsDataURL(file); // 🔁 Trigger onload
  };

  // ✅ Grant Access to Doctor
  const handleGrantAccess = async () => {
    if (!Web3.utils.isAddress(doctorAddress)) {
      alert("Invalid Ethereum address.");
      return;
    }

    const web3 = new Web3(window.ethereum);
    const contract = new web3.eth.Contract(contractABI.abi, contractAddress);
    await contract.methods.grantAccess(doctorAddress).send({ from: account });

    alert(`✅ Access granted to doctor: ${doctorAddress}`);
  };

  return (
    <div className="patient-container">
      <h2>🧠 Personal Data</h2>
      <br></br>
      <button className="btn upload-btn" onClick={connectWallet}>Connect MetaMask</button>
      <br></br>
      {account && <p><strong>Connected Account:</strong> {account}</p>}
      <br></br>
      <div className="upload-section">
        <input type="file" onChange={handleFileChange} />
        <button className="btn upload-btn" onClick={handleUpload} disabled={uploading}>
          {uploading ? "Encrypting & Uploading..." : "Encrypt & Upload"}
        </button>
      </div>
      <br></br>
  
      <div className="grant-section">
        <input
          type="text"
          placeholder="Enters Ethereum Address"
          value={doctorAddress}
          onChange={(e) => setDoctorAddress(e.target.value)}
        />
        <button className="btn upload-btn" onClick={handleGrantAccess}>Grant Access</button>
      </div>

      {ipfsHash && (
        <div className="result">
          <p><strong>✅ File Uploaded:</strong></p>
          <code>{ipfsHash}</code>
          <p>
            <a href={`https://gateway.pinata.cloud/ipfs/${ipfsHash}`} target="_blank" rel="noopener noreferrer">
              📂 View on IPFS
            </a>
          </p>
        </div>
      )}
    </div>
  );
};

export default Patient;
