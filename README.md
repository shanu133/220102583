# Afford Medcare - Backend Assessment

This repository contains the backend assessment submission.

## Setup and Running the Project

1.  Clone the repository.
2.  Install dependencies:
    `npm install`
3.  Start the server:
    `npm start` 
    (You'll need to add `"start": "node index.js"` to your `package.json` scripts)

## API Endpoints

* `GET /products`: Fetches all products from the Fake Store API.
* `GET /products/:productId`: Fetches a single product by its ID.

The application uses an in-memory cache to improve performance for subsequent requests. All requests are logged to `requests.log`.