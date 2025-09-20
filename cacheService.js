// cacheService.js
const cache = new Map();

// We'll set a simple TTL (Time to Live) of 5 minutes for our cache
const TTL = 5 * 60 * 1000; 

function get(key) {
    const item = cache.get(key);
    if (!item) return null;

    // Check if item is expired
    if (Date.now() > item.expiry) {
        cache.delete(key);
        return null;
    }

    return item.value;
}

function set(key, value) {
    const expiry = Date.now() + TTL;
    cache.set(key, { value, expiry });
}

module.exports = { get, set };