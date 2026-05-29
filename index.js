const express = require('express');
const app = express();
const env = require('dotenv');
env.config();
var cors = require('cors');
app.use(cors());

const { MongoClient, ServerApiVersion } = require('mongodb');
const port = process.env.PORT || 5000;
app.use(express.json());

const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    },
});

async function run() {
    try {
        await client.connect();
        const database = client.db('ghure_berai');
        const usersCollection = database.collection('travel_places');
        app.get('/destinations', async (req, res) => {
            const cursor = usersCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        });
        app.post('/destinations', async (req, res) => {
            const user = req.body;
            const result = await usersCollection.insertOne(user);
            res.send(result);
        });

        await client.db('admin').command({ ping: 1 });
        console.log(
            'Pinged your deployment. You successfully connected to MongoDB!'
        );
    } finally {
        // await client.close();
    }
}

run();

app.get('/', (req, res) => {
    res.send('Server is running successfully');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});