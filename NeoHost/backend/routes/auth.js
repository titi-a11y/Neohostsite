const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../db");

const router = express.Router();

router.post("/register", async (req, res) => {
  const { email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  db.prepare("INSERT INTO users(email,password) VALUES (?,?)")
    .run(email, hash);
  res.json({ ok: true });
});

router.post("/login", async (req, res) => {
  const user = db.prepare("SELECT * FROM users WHERE email=?")
    .get(req.body.email);

  if (!user) return res.status(401).json({ error: "Erreur" });

  const ok = await bcrypt.compare(req.body.password, user.password);
  if (!ok) return res.status(401).json({ error: "Erreur" });

  const token = jwt.sign(user, process.env.JWT_SECRET);
  res.json({ token, user });
});

module.exports = router;
