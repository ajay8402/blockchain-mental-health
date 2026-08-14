import React, { useState } from 'react';
import Web3 from 'web3';
import CryptoJS from 'crypto-js';
import contractABI from '../contracts/PatientAccessControl.json';
import './Doctor.css';

const contractAddress = '0xdA4Ab072F46eD0D5A48BD6e3E1aDe35CbAA7E5d0'; // Replace with your deployed contract address

const Doctor = () => {
  const [account, setAccount] = useState('');
  const [patientAddress, setPatientAddress] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [fileHashes, setFileHashes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hiddenIndexes, setHiddenIndexes] = useState([]);

  const connectWallet = async () => {
    if (window.ethereum) {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      setAccount(accounts[0]);
    } else {
      alert("MetaMask not detected!");
    }
  };

  const fetchFiles = async () => {
    if (!Web3.utils.isAddress(patientAddress)) {
      alert("Please enter a valid Ethereum address.");
      return;
    }

    try {
      const web3 = new Web3(window.ethereum);
      const contract = new web3.eth.Contract(contractABI.abi, contractAddress);
      setLoading(true);
      const files = await contract.methods.getFilesByPatient(patientAddress).call({ from: account });
      setFileHashes(files);
    } catch (error) {
      console.error("Error fetching files:", error);
      alert("❌ Access denied or error fetching files.");
    } finally {
      setLoading(false);
    }
  };

  const downloadAndDecrypt = async (ipfsHash, index) => {
    if (!secretKey) {
      alert("❗ Please enter the secret key.");
      return;
    }
  
    try {
      const response = await fetch(`https://gateway.pinata.cloud/ipfs/${ipfsHash}`);
      const encryptedText = await response.text();
  
      const decryptedBytes = CryptoJS.AES.decrypt(encryptedText, secretKey);
      const decryptedBase64 = decryptedBytes.toString(CryptoJS.enc.Utf8);
  
      if (!decryptedBase64 || !decryptedBase64.startsWith("data:")) {
        alert("❌ Decryption failed. Possibly wrong key.");
        return;
      }
  
      // ✅ Extract MIME type and base64 data
      const [metadata, base64Data] = decryptedBase64.split(',');
      const mimeType = metadata.match(/data:(.*);base64/)[1];
      const extension = mimeType.split('/')[1]; // e.g. pdf, png
  
      // Decode base64 to binary
      const binary = atob(base64Data);
      const byteArray = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        byteArray[i] = binary.charCodeAt(i);
      }
  
      const blob = new Blob([byteArray], { type: mimeType });
      const url = URL.createObjectURL(blob);
  
      // ✅ Ask user: Download or Preview
      const shouldDownload = window.confirm("✅ Decrypted! Do you want to download the file?\nClick Cancel to just preview it.");
  
      if (shouldDownload) {
        const a = document.createElement('a');
        a.href = url;
        a.download = `DecryptedFile${index + 1}.${extension}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else {
        window.open(url, '_blank');
      }
    } catch (err) {
      console.error("Decryption error:", err);
      alert("❌ Error decrypting or downloading file.");
    }
  };
  

  return (
    <div className="doctor-container">
      <h2> Person  Dashboard</h2>
      <br></br>
      <button className="btn upload-btn" onClick={connectWallet}>Connect MetaMask</button>
      <br></br>
      {account && <p><strong>Connected Account:</strong> {account}</p>}

      <br></br>
      
      <input
        type="text"
        placeholder="Enter Patient Ethereum Address"
        value={patientAddress}
        onChange={(e) => setPatientAddress(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Secret Key to Decrypt"
        value={secretKey}
        onChange={(e) => setSecretKey(e.target.value)}
      />

      <br></br>

      <button className="btn upload-btn" onClick={fetchFiles} disabled={loading}>
        {loading ? "Fetching..." : "Fetch Files"}
      </button>

      {hiddenIndexes.length > 0 && (
        <button className="btn upload-btn" onClick={() => setHiddenIndexes([])}>🔁 Show All Files</button>
      )}

      <ul>
        {fileHashes
          .map((hash, idx) => ({ hash, idx }))
          .filter(({ idx }) => !hiddenIndexes.includes(idx))
          .map(({ hash, idx }) => (
            <li key={idx}>
              <a
                href={`https://gateway.pinata.cloud/ipfs/${hash}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                View File {idx + 1}
              </a>
              &nbsp;|&nbsp;
              <button className onClick={() => downloadAndDecrypt(hash, idx)}>
                🔓 Decrypt & Download
              </button>
              &nbsp;|&nbsp;
              <button className onClick={() => setHiddenIndexes([...hiddenIndexes, idx])}>
                ❌ Remove
              </button>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default Doctor;
