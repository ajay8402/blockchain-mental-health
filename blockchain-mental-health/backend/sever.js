const Web3 = require('web3');
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const web3 = new Web3("http://127.0.0.1:8545"); // Connect to Ganache

app.get("/", (req, res) => {
    res.send("Blockchain API is running...");
});

app.listen(5000, () => console.log("Server running on port 5000"));
