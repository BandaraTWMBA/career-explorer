//pass=lasBDtEwXJWllcqM

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');


const userRoutes = require('./Route/UserRoutes');
const careerRoutes = require('./Route/CareerRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/careers', careerRoutes);
app.get("/", (req, res) => {
  res.send("Backend is running...");
});





// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || "mongodb+srv://admin:lasBDtEwXJWllcqM@cluster0.gbl5a2s.mongodb.net/")
  .then(() => {
    console.log("Connected to MongoDB");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:5000`);
    });
  })
  .catch(err => console.log(err));
