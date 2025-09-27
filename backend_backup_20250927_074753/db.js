//backend/db.js
const { MongoClient } = require("mongodb");

const uri = "mongodb://127.0.0.1:27017"; // replace with Atlas URI if using online DB
const client = new MongoClient(uri);

let db;

async function connectDB() {
    if (!db) {
        await client.connect();
        db = client.db("recipeDB"); // DB name
    }
    return db;
}

module.exports = connectDB;
