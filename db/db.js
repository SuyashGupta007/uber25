const mongoose = require('mongoose');

function connectDB() {
   mongoose.connect(process.env.DB_CONNECT).then(()=>{
    console.log("DB connected successfully");
}).catch((err)=>{
    console.log("DB connection failed",err);
})
}

module.exports = connectDB;

