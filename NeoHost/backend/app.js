require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.use("/api/auth", require("./routes/auth"));
app.use("/api/plans", require("./routes/plans"));
app.use("/api/orders", require("./routes/orders"));

module.exports = app;
app.get("/api/status", (req, res) => {
  res.json({
    status: "OK",
    backend: "ONLINE",
    time: new Date().toISOString()
  });
});
