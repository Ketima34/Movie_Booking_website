const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MAMP MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "log",
  port: 8889
});

db.connect(err => {
  if (err) {
    console.log("❌ DB Error:", err);
  } else {
    console.log("✅ Connected to MySQL (MAMP)");
  }
});

// API
app.get("/movies", (req, res) => {
  db.query("SELECT * FROM movies", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
