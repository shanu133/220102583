// loggingMiddleware.js
const fs = require('fs');

const logger = (req, res, next) => {
    const start = Date.now();
    const { method, url } = req;
    const timestamp = new Date().toISOString();

    res.on('finish', () => {
        const duration = Date.now() - start;
        const { statusCode } = res;
        const logMessage = `${timestamp} - ${method} ${url} - ${statusCode} [${duration}ms]\n`;

        fs.appendFile('requests.log', logMessage, (err) => {
            if (err) {
                console.error('Failed to write to log file:', err);
            }
        });
    });

    next();
};

module.exports = logger;