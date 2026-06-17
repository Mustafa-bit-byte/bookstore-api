const mongoose = require('mongoose');

// Connect to MongoDB using the URI provided in the .env file.
// Works with both a local MongoDB instance and a MongoDB Atlas cloud cluster.
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    // Exit the process with failure if the DB connection cannot be established
    process.exit(1);
  }
};

module.exports = connectDB;
