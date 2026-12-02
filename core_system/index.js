const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require ('dotenv').config();
const path = require('path');

// Import routes
const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(express.json()); // to parse JSON data
app.use(express.urlencoded({ extended: true })); // to parse        

// Middleware for handling CORS requests

app.use(cors(
    {
        origin: true, 
        methods: 'GET, POST, PUT, DELETE',
        credentials: true
    }
));

// Connect to MongoDB

mongoose.connect(process.env.DATABASE_URL)
   .then(() => console.log('MongoDB connected sucessfully.'))
   .catch(err => console.log("failed to connect database",err));

app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Use routes

app.use('/user', userRoutes);

// Serve static files from the Vite build output in frontend/dist
app.use(express.static(path.join(__dirname, '../INGRECIPE/dist')));

// Route for the homepage and any other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../INGRECIPE/dist', 'index.html'));
});


app.listen(3000, (req, res) => {
    console.log('Server is running on port 3000');
});