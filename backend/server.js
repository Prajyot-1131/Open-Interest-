 import express from 'express';
import axios from 'axios';
import cors from 'cors';

const app = express();
app.use(cors());

// PASTE YOUR COOKIE HERE (Get it from F12 -> Network -> headers)
const MANUAL_COOKIE = "nsit= tfuoNhGHOcknZSm0BFUu8H8bu9n2s;";

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36';

app.get('/api/data', async (req, res) => {
    const { identifier } = req.query;
    const symbol = identifier ? identifier.toUpperCase() : 'NIFTY';
    const isIndex = ["NIFTY", "BANKNIFTY", "FINNIFTY", "MIDCPNIFTY"].includes(symbol);
    
    const url = `https://www.nseindia.com/api/option-chain-${isIndex ? "indices" : "equities"}?symbol=${encodeURIComponent(symbol)}`;

    try {
        const response = await axios.get(url, {
            headers: {
                'User-Agent': UA,
                'Cookie': MANUAL_COOKIE, // Use the manual cookie
                'Referer': 'https://www.nseindia.com/option-chain',
                'Accept': '*/*',
                'Accept-Encoding': 'gzip, deflate, br',
                'Connection': 'keep-alive'
            }
        });
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: "Still blocked", details: error.message });
    }
});

app.listen(6123, () => console.log('Server live on 6123'));