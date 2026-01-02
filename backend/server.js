const express = require('express');
const cors = require('cors');
const {MongoClient} = require('mongodb');
// f const uri = "your_mongodb_connection_string_here";
let db;
let client;
async function connectionDb() {
  const uri = "mongodb://127.0.0.1:27017";
  const dbName = "todoApp";

  try {
    client = new MongoClient(uri);
    await client.connect();

    db = client.db(dbName);
    console.log("Connected to database");

  } catch (err) {
    console.error("DB connection failed", err);
  }
}
connectionDb()

const app = express();
app.use(cors());
app.use(express.json());

const todos = [];

app.get("/", async (req, res) => {
  console.log("Default Route");

  try {
    const data = await db.collection("todos").find({}).toArray();
    console.log("Data:", data);
    res.send(data)
  } catch (err) {
    console.log("Error occurred", err);
  }
});

app.get('/todos', async (req, res) => {
    res.json({ todos });

});

app.post('/add-item', async(req, res) => {
   console.log(req.body)
   try {
    await db.collection("todos").insertOne(req.body);
    console.log("Item added successfully");
  } catch (err) {
    console.log("Error occurred", err);
  }
});

app.listen(3000, () => {
    console.log('server is running...');
});