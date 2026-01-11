require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

// Routes
app.use("/auth", require("./routes/auth"));
app.use("/requests", require("./routes/requests"));

// Test route
app.get("/", (req, res) => {
  res.send("CampusConnect Backend Running");
});

// Port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});