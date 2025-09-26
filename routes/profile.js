const express = require("express");
const db = require("../db");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  try {
    const rows = await db("SELECT id, name, email, age, created_at FROM users WHERE id = ?", [req.user.id]);
    if (!rows.length) return res.status(404).json({ error: "User not found" });
    return res.status(200).json({ profile: rows[0] });
  } catch (e) {
    return res.status(500).json({ error: "Server error", message: e.message });
  }
});

module.exports = router;