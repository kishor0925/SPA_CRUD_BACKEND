const mongoose = require('mongoose');
const uri = process.env.MONGO_URI;

async function connectDB() {
    await mongoose.connect(uri);
    console.log('Mongoose Connected')
}


module.exports = connectDB;