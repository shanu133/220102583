// FINAL CORRECT CODE FOR index.js
const express = require('express');
const axios = require('axios');
const fs = require('fs');

const app = express();
const PORT = 3000;
const API_BASE_URL = 'https://fakestoreapi.com/products';

// --- MANDATORY LOGGING MIDDLEWARE ---
const requestLogger = (req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        const logEntry = `${new Date().toISOString()} | ${req.method} ${req.originalUrl} | ${res.statusCode} | ${duration}ms\n`;
        
        fs.appendFile('requests.log', logEntry, (err) => {
            if (err) {
                console.error('Failed to log request:', err);
            }
        });
    });
    next();
};

app.use(requestLogger);

// --- API ROUTES ---
app.get('/products', async (req, res) => {
    try {
        const response = await axios.get(API_BASE_URL);
        res.status(200).json(response.data);
    } catch (error) {
        res.status(500).json({ message: 'An error occurred while fetching products.' });
    }
});

app.get('/products/:productId', async (req, res) => {
    try {
        const { productId } = req.params;
        const response = await axios.get(`${API_BASE_URL}/${productId}`);
        
        if (response.data) {
            res.status(200).json(response.data);
        } else {
            res.status(404).json({ message: `Product with ID ${productId} not found.` });
        }
    } catch (error) {
        res.status(500).json({ message: 'An error occurred while fetching the product.' });
    }
});

app.get('/', (req, res) => {
    res.send('Backend Assessment Server is Online!');
});

app.listen(PORT, () => {
    console.log(`Server is listening on http://localhost:${PORT}`);
});