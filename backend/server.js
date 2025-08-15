require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const authRoutes = require("./routes/auth");
const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:3000" }));

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "testdb",
});
db.connect((err) => {
  if (err) {
    console.log("DB Connection Failed:", err);
  } else {
    console.log("DB Connected Successfully");
  }
});
app.use((req, res, next) => {
  req.db = db;
  next();
});
app.use("/api/auth", authRoutes);
app.listen(8900, () => {
  console.log("Server started on http://localhost:8900");
});
