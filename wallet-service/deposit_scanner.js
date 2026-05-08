const TronWeb = require('tronweb');
const axios   = require('axios');
require('dotenv').config();

const USDT_CONTRACT = 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t';

const tronWeb = new TronWeb({
    fullHost: 'https://api.trongrid.io',
    headers: { 'TRON-PRO-API-KEY': process.env.TRONGRID_API_KEY || 'placeholder_key' }
});

async function scanDeposits(userAddress) {
    const url = `https://api.trongrid.io/v1/accounts/${userAddress}/transactions/trc20`;

    try {
        const { data } = await axios.get(url, {
            params: { contract_address: USDT_CONTRACT, limit: 20 },
            headers: { 'TRON-PRO-API-KEY': process.env.TRONGRID_API_KEY || 'placeholder_key' }
        });

        const txs = data.data || [];

        for (const tx of txs) {
            if (tx.to === userAddress && tx.type === 'Transfer') {
                const amount = tx.value / 1e6;
                const txHash = tx.transaction_id;
                // Simplified confirmation logic for placeholder
                const confirmed = true;

                if (confirmed) {
                    await axios.post('http://localhost:8000/api/internal/deposit-detected', {
                        address : userAddress,
                        amount  : amount,
                        tx_hash : txHash,
                    }).catch(() => {}); // Ignore offline backend errors for scanner
                }
            }
        }
    } catch(e) {
        console.error(`Error scanning ${userAddress}:`, e.message);
    }
}
console.log('Deposit scanner ready (running in polling mode when uncommented).');
