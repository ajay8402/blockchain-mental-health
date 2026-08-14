import React, { useState } from "react";

const UploadSection = ({ uploadToIPFS, decryptFile, connectWallet }) => {
  const [file, setFile] = useState(null);

  const handleChange = (e) => setFile(e.target.files[0]);

  return (
    <div className="p-4">
      <button onClick={connectWallet}>Connect Wallet</button>

      <input type="file" onChange={handleChange} />
      <button onClick={() => uploadToIPFS(file)}>Upload File</button>

      <button onClick={decryptFile}>Download & Decrypt File</button>
    </div>
  );
};

export default UploadSection;
