const express = require('express');
const path = require('path');

const app = express();
const PORT = 4200;
const axios = require('axios');

app.use(express.json());

const router = express.Router();
const API_BASE = "http://localhost:7092";

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

app.use(async (req, res) => {
  try {
    const url = `${API_BASE}${req.originalUrl}`;

    const response = await axios({
      method: req.method,
      url,
      data: req.body,
      headers: { "Content-Type": "application/json" }
    });
  res.status(response.status).json(response.data);
  } catch (error) {
    console.log("Routing error:", error.message);
    res.status(error.response?.status || 500).json({
      error: "Request failed",
      details: error.response?.data || error.message
    });
  }
});