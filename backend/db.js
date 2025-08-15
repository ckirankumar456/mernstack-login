const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "testdb",
});
db.connect((err) => {
  if (err) {
    console.error("MySQL Connection Error:");
    return;
  }
  console.log("MySQL Connected");
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_name VARCHAR(250) NOT NULL,
      password VARCHAR(250) NOT NULL
    )
  `;
  db.query(createTableQuery, (err) => {
    if (err) {
      console.error("Error creating table:");
    } else {
      console.log("Table Created");
    }
  });
});

module.exports = db;
