const express = require("express");
const CONFIG = require("./config");
const indexRoutes = require("./routes/index");
const authRoutes = require("./routes/auth");
const profileRoutes = require("./routes/profile");

const app = express();
app.use(express.json());

app.use("/", indexRoutes);
app.use("/auth", authRoutes);
app.use("/profile", profileRoutes);

app.use((req, res) => res.status(404).json({ error: "Not found" }));

app.listen(CONFIG.PORT, () => {
  console.log(`API running on http://localhost:${CONFIG.PORT}`);
});