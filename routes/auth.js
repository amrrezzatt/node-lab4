const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../db");
const CONFIG = require("../config");
const { registerSchema, loginSchema } = require("../validation/auth");

const router = express.Router();

router.post("/register", async (req, res) => {
  const { error, value } = registerSchema.validate(req.body, { abortEarly: false, stripUnknown: true });
  if (error) {
    return res.status(400).json({ error: "Validation failed", details: error.details.map(d => d.message) });
  }
  const { name, email, password, age } = value;
  try {
    const dup = await db("SELECT id FROM users WHERE email = ?", [email]);
    if (dup.length) return res.status(409).json({ error: "Email already in use" });
    const password_hash = await bcrypt.hash(password, CONFIG.AUTH.BCRYPT_ROUNDS);
    const result = await db("INSERT INTO users (name, email, password_hash, age) VALUES (?, ?, ?, ?)", [name, email, password_hash, age]);
    const [user] = await db("SELECT id, name, email, age, created_at FROM users WHERE id = ?", [result.insertId]);
    return res.status(201).json({ user });
  } catch (e) {
    return res.status(500).json({ error: "Server error", message: e.message });
  }
});

router.post("/login", async (req, res) => {
  const { error, value } = loginSchema.validate(req.body, { abortEarly: false, stripUnknown: true });
  if (error) {
    return res.status(400).json({ error: "Validation failed", details: error.details.map(d => d.message) });
  }
  const { email, password } = value;
  try {
    const rows = await db("SELECT id, email, password_hash FROM users WHERE email = ?", [email]);
    if (!rows.length) return res.status(401).json({ error: "Invalid credentials" });
    const ok = await bcrypt.compare(password, rows[0].password_hash);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });
    const token = jwt.sign({ id: rows[0].id, email: rows[0].email }, CONFIG.AUTH.JWT_SECRET, { expiresIn: CONFIG.AUTH.EXPIRES_IN });
    return res.status(200).json({ token });
  } catch (e) {
    return res.status(500).json({ error: "Server error", message: e.message });
  }
});

module.exports = router;