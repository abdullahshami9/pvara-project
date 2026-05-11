require('dotenv').config();
const express = require('express');
const TronWeb = require('tronweb');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const tronWeb = new TronWeb({
    fullHost: 'https://api.trongrid.io',
    headers: { 'TRON-PRO-API-KEY': process.env.TRONGRID_API_KEY || 'placeholder_key' }
});

app.post('/api/create-wallet', async (req, res) => {
    try {
        const account = await tronWeb.createAccount();
        res.json({ address: account.address.base58, privateKey: account.privateKey });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.post('/api/send-usdt', async (req, res) => {
    const { from_address, to_address, amount, private_key } = req.body;
    const USDT_CONTRACT = 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t';

    try {
        const tronWebSender = new TronWeb({
            fullHost: 'https://api.trongrid.io',
            headers: { 'TRON-PRO-API-KEY': process.env.TRONGRID_API_KEY || 'placeholder_key' },
            privateKey: private_key
        });

        const amountSun = Math.floor(amount * 1e6);
        const contract = await tronWebSender.contract().at(USDT_CONTRACT);
        const tx = await contract.transfer(to_address, amountSun).send({
            feeLimit: 50_000_000,
            callValue: 0,
        });

        res.json({ success: true, txHash: tx });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

const port = process.env.PORT || 5002;
app.listen(port, () => console.log(`Wallet service on :${port}`));
