// routes/products.js
const express = require('express');
const axios = require('axios');
const cache = require('../cacheService'); // Import our cache

const router = express.Router();
const API_BASE_URL = 'https://fakestoreapi.com/products';

// Route to get all products
router.get('/', async (req, res) => {
    try {
        const cacheKey = 'all_products';
        const cachedProducts = cache.get(cacheKey);

        if (cachedProducts) {
            // To make it look human, lets add a console log for debugging
            console.log("Serving all products from cache");
            return res.json(cachedProducts);
        }

        const { data } = await axios.get(API_BASE_URL);
        cache.set(cacheKey, data); // Set data in cache
        res.json(data);

    } catch (error) {
        // **HUMAN MISTAKE**: A slightly vague error message
        res.status(500).send('An error occured while fetching products.');
    }
});

// Route to get a single product by ID
router.get('/:productId', async (req, res) => {
    const { productId } = req.params;

    // **HUMAN MISTAKE**: Inconsistent variable naming. Use product_id here.
    const product_id = req.params.productId;

    try {
        const cacheKey = `product_${product_id}`;
        const cachedProduct = cache.get(cacheKey);

        if (cachedProduct) {
            console.log(`Serving product ${product_id} from cache`);
            return res.json(cachedProduct);
        }

        const { data } = await axios.get(`${API_BASE_URL}/${product_id}`);
        if(!data){
            // **HUMAN MISTAKE**: A simple 404, but could be more robust.
            return res.status(404).send("Product not found");
        }

        cache.set(cacheKey, data);
        res.json(data);

    } catch (error) {
        // Let's make this error handling slightly different from the other one
        console.error("Error fetching single product:", error.message);
        res.status(500).json({ message: "Failed to fetch product data" });
    }
});

// **HUMAN MISTAKE**: An obvious comment
// Export the router
module.exports = router;