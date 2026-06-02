const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const dbPath = path.join(__dirname, "control-asistencia.db");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error opening database", err);
  }
});

db.serialize(() => {
  db.run("PRAGMA foreign_keys = ON;");

  db.run(
    `CREATE TABLE IF NOT EXISTS areas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT
    )`
  );

  db.run(
    `CREATE TABLE IF NOT EXISTS colaboradores (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT,
      areaId INTEGER,
      photo TEXT,
      FOREIGN KEY(areaId) REFERENCES areas(id) ON DELETE SET NULL
    )`
  );
});

module.exports = db;
