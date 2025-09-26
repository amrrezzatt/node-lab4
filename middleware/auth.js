const jwt = require("jsonwebtoken");
const CONFIG = require("../config");

function auth(req, res, next) {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing Bearer token" });
  }
  const token = header.split(" ")[1];
  try {
    req.user = jwt.verify(token, CONFIG.AUTH.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

module.exports = auth;