const mongoose = require('mongoose');

// ✅ URI should be a string
const URI = process.env.MONGODB_URI;

const connectDb = async () => {
    try {
        await mongoose.connect(URI);
        console.log("Connection successful to DB");
    } catch (error) {
        console.error("Connection failed:", error.message);
    }
};

module.exports = connectDb;
 