const env = require("./env");
const { MongoClient } = require("mongodb");

let client;
let database;

async function connectDB() {
  try {
    client = new MongoClient(env.MONGO_URI);

    await client.connect();

    database = client.db();

    console.log("[DB] - MongoDB Connected");

    return database;
  } catch (error) {
    console.error("[DB] - MongoDB Connection Failed");
    console.error(error);

    process.exit(1);
  }
}

function getDB() {
  if (!database) {
    throw new Error("Database not initialized");
  }

  return database;
}

async function closeDB() {
  if (client) {
    await client.close();
    console.log("[DB] - MongoDB Connection Closed");
  }
}

module.exports = {
  connectDB,
  getDB,
  closeDB,
};
