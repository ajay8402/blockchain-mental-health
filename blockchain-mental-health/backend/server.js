import Web3 from 'web3'; // ✅ Use ES module import

const web3 = new Web3("http://127.0.0.1:7545"); // ✅ Directly pass the provider URL

console.log("Connected to Blockchain:", web3.currentProvider);

import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Blockchain API is running...");
});

app.listen(5000, () => console.log("Server running on port 5000"));
