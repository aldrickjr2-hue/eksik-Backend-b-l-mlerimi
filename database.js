const mysql = require("mysql2/promise");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "TON_MOT_DE_PASSE",
  database: "boutique_db"
});

async function createTables() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS utilisateurs (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nom VARCHAR(100) NOT NULL,
      email VARCHAR(150),
      motdepasse VARCHAR(255) NOT NULL
    )
  `);

  console.log("Table utilisateurs prête");
}

createTables();

module.exports = db;