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
      documento TEXT,
      role TEXT,
      email TEXT,
      telefono TEXT,
      genero TEXT,
      areaId INTEGER,
      photo TEXT,
      FOREIGN KEY(areaId) REFERENCES areas(id) ON DELETE SET NULL
    )`
  );

  db.run(
    `CREATE TABLE IF NOT EXISTS novedades (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tipo TEXT NOT NULL,
      asunto TEXT NOT NULL,
      descripcion TEXT,
      fechaInicio TEXT,
      fechaFin TEXT,
      archivo TEXT,
      estado TEXT NOT NULL DEFAULT 'pendiente',
      justificacionRechazo TEXT,
      createdAt TEXT NOT NULL DEFAULT (datetime('now','localtime')),
      updatedAt TEXT
    )`
  );
});

module.exports = db;

