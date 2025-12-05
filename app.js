require('dotenv').config()
const express = require('express');
const app = express();
const connnectDB = require('./db/db');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const userRoutes = require('./routes/user.routes');

app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

connnectDB();
app.get('/',(req,res)=>{
    res.send("Hii i am home page")
})
app.use('/users',userRoutes);

module.exports = app;