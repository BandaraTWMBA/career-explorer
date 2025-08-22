//pass=lasBDtEwXJWllcqM

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const userRoutes = require('./Routes/UserRoutes');

const app = express();

//middleware
app.use(cors());
app.use(bodyParser.json());

app.use("/", (req, res, next) => {
    res.send("Hello World");
})

mongoose.connect("mongodb+srv://admin:lasBDtEwXJWllcqM@cluster0.gbl5a2s.mongodb.net/")
.then(() => console.log("Connected to MongoDB"))
.then (() => {
    app.listen(5000);
})
.catch(err => console.log((err)));

// Routes
app.use('/api/users', userRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});