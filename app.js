const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const connectDB = require('./config/db');



connectDB();

const app = express();
const port = process.env.PORT || 5000;


app.use(express.json());
app.get('/', (req,res)=>{
    res.send('Welcome to the Express + MongoDB Backend!');
});