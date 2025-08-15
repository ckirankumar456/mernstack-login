const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const router = express.Router();

// Register Route
router.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const sql = "INSERT INTO loginuser (user_name, password) VALUES (?, ?)";
  req.db.query(sql, [username, hashedPassword], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Register Failed" });
    }
    const token = jwt.sign(
      { username },
      process.env.JWT_SECRET || "default_secret",
      { expiresIn: "2h" }
    );
    return res.json({ message: "Register Successfully", token });
  });
});

// Login Route
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const sql = "SELECT * FROM loginuser WHERE user_name=?";
  req.db.query(sql, [username], async (err, result) => {
    if (err || result.length === 0) {
      return res.status(401).json({ message: "Invalid username or password" });
    }
    const match = await bcrypt.compare(password, result[0].password);
    if (!match) {
      return res.status(401).json({ message: "Invalid username or password" });
    }
    const token = jwt.sign(
      { username },
      process.env.JWT_SECRET || "default_secret",
      { expiresIn: "2h" }
    );
    return res.json({ message: "Login Successfully", token });
  });
});

module.exports = router;
