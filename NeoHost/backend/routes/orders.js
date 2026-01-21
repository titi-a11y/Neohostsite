const express = require("express");
const db = require("../db");
const router = express.Router();

router.post("/", (req, res) => {
  const { user_id, plan_id } = req.body;
  db.prepare("INSERT INTO orders(user_id,plan_id,status) VALUES (?,?,?)")
    .run(user_id, plan_id, "ACTIVE");
  res.json({ ok: true });
});

router.get("/", (req, res) => {
  res.json(db.prepare("SELECT * FROM orders").all());
});

module.exports = router;
