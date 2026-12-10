
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "HeartHost Backend",
    status: "Online",
    message: "Minecraft hosting management API is running."
  });
});

app.get("/api/servers", (req, res) => {
  res.json({
    success: true,
    servers: [],
    message: "No Minecraft servers are connected yet."
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "healthy"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`HeartHost backend running on port ${PORT}`);
});
