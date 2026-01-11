const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://campusconnect:campusconnect12345@cluster0.7isfly3.mongodb.net/campusconnect");

    console.log("MongoDB connected");
  } catch (err){
    console.error(err.message);
    process.exit(1);
  }
};

module.exports = connectDB;