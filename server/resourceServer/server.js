require('dotenv').config()

const express =require("express")
const app = express()
const jwt = require('jsonwebtoken')
const mongoose = require('mongoose')
const cors = require('cors')
const Bookkeeping = require('./models/bookkeepingModel')

app.use(cors({
    origin: 'http://localhost:3000', 
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json())

//create and post bookkeep
app.post('/bookkeeping', authenticateToken, async (req, res) => {
    try {
        // 1. Create a new document instance using data from the request body
        // 2. Attach the userId from the verified JWT (req.user.id)
        const newRecord = new Bookkeeping({
            userId: req.user.id, 
            description: req.body.description,
            amount: req.body.amount,
            type: req.body.type // e.g., 'income' or 'expense'
        });
        // 3. Save to MongoDB
        const savedRecord = await newRecord.save();
        // 4. Return the saved record with a 201 Created status
        res.status(201).json(savedRecord);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error saving bookkeeping record" });
    }
});

//get bookkeeps associated to the user
app.get('/bookkeeping', authenticateToken, async (req, res) => {
    try {
        // Find all records where the userId matches the ID stored in the JWT
        // 'req.user.id' comes from the payload you set during login
        const records = await Bookkeeping.find({ userId: req.user.id });
        // If you want to return a message when no records are found:
        if (!records || records.length === 0) {
            return res.status(404).json({ message: "No records found for this user." });
        }
        res.json(records);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error while fetching records" });
    }
});

function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]
    if (token == null) return res.sendStatus(401)
    
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
        if (err) return res.sendStatus(403)
        req.user = user
        next()
    })
}

//connect to db
mongoose.connect(process.env.MONGO_URL)
.then(() => {
    //listen for requests
    app.listen(process.env.PORT, () => {
        console.log('connected to db and listening on port ', process.env.PORT)
    })
})
.catch((error) => {
    console.log(error)
})