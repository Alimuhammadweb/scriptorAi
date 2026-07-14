const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://USERNAME:PASSWORD@cluster0.506gyhi.mongodb.net/non?retryWrites=true&w=majority";

async function run() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("Connected!");
  } catch (e) {
    console.error(e);
  } finally {
    await client.close();
  }
}

run();