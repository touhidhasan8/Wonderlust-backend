const express = require('express');
const app = express();
const env = require('dotenv');
env.config();
var cors = require('cors');
app.use(cors());

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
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
        const bookingCollection = database.collection('bookings');
        // Data retrieval API
        app.get('/destinations', async (req, res) => {
            const cursor = usersCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        });
        // Data Add API
        app.post('/destinations', async (req, res) => {
            const user = req.body;
            const result = await usersCollection.insertOne(user);
            res.send(result);
        });
        // Data retrieval by ID API
        app.get('/destinations/:id', async (req, res) => {
            const { id } = req.params;
            const query = { _id: new ObjectId(id) };
            const result = await usersCollection.findOne(query);
            res.send(result);
        });

        // Data Update 
        app.patch('/destinations/:id', async (req, res) => {
            const { id } = req.params;
            const update = req.body;
            const result = await usersCollection.updateOne(
                { _id: new ObjectId(id) },
                { $set: update },
            )
            res.send(result);
        })

        // Delete API
        app.delete('/destinations/:id', async (req, res) => {
            const { id } = req.params;
            const result = await usersCollection.deleteOne({_id: new ObjectId(id)});
            res.send(result);
        });

        // Booking Data user Api
        app.get('/bookings/:userId', async (req, res) => {
            const {userId}= req.params;
            const result = await bookingCollection.find({userId}).toArray();
           res.json(result);
            
        })

        // Booking API
        app.post("/bookings", async (req,res)=>{
            const booking = req.body;
            const result = await bookingCollection.insertOne(booking);
            res.send(result);

        })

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