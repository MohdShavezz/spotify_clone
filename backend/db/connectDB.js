const mongoose = require("mongoose");
const migrateData = require("./migration.js");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    // migrateData()
    console.log("MongoDB connected!!");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
