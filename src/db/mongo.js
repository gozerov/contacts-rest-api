const { MongoClient } = require('mongodb');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/test';

let db;

async function connectMongo() {
  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  db = client.db();
  console.log('MongoDB connected');
}

function getDb() {
  if (!db) {
    throw new Error('MongoDB not initialized');
  }
  return db;
}

module.exports = connectMongo;
module.exports.getDb = getDb;
