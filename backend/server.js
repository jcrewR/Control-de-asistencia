const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json({ limit: "5mb" }));

app.get("/api/areas", (req, res) => {
  db.all("SELECT * FROM areas ORDER BY id DESC", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.get("/api/areas-with-colaboradores", (req, res) => {
  db.all("SELECT * FROM areas ORDER BY id DESC", (err, areas) => {
    if (err) return res.status(500).json({ error: err.message });

    db.all("SELECT * FROM colaboradores", (err2, colaboradores) => {
      if (err2) return res.status(500).json({ error: err2.message });

      const grouped = areas.map((area) => ({
        ...area,
        colaboradores: colaboradores.filter((c) => c.areaId === area.id),
      }));

      res.json(grouped);
    });
  });
});

app.get("/api/colaboradores", (req, res) => {
  db.all("SELECT * FROM colaboradores ORDER BY id DESC", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post("/api/areas", (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ error: "El título es obligatorio." });

  db.run(
    "INSERT INTO areas (title, description) VALUES (?, ?)",
    [title, description || null],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, title, description: description || null });
    }
  );
});

app.post("/api/colaboradores", (req, res) => {
  const { name, documento, role, areaId, photo, email, telefono, genero } = req.body;
  if (!name) return res.status(400).json({ error: "El nombre es obligatorio." });

  db.run(
    "INSERT INTO colaboradores (name, documento, role, areaId, photo, email, telefono, genero) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [name, documento || null, role || null, areaId || null, photo || null, email || null, telefono || null, genero || null],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, name, documento: documento || null, role: role || null, areaId: areaId || null, photo: photo || null, email: email || null, telefono: telefono || null, genero: genero || null });
    }
  );
});

app.put("/api/areas/:id", (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  db.run(
    "UPDATE areas SET title = ?, description = ? WHERE id = ?",
    [title, description || null, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: Number(id), title, description: description || null });
    }
  );
});

app.put("/api/colaboradores/:id", (req, res) => {
  const { id } = req.params;
  const { name, documento, role, areaId, photo, email, telefono, genero } = req.body;
  db.run(
    "UPDATE colaboradores SET name = ?, documento = ?, role = ?, areaId = ?, photo = ?, email = ?, telefono = ?, genero = ? WHERE id = ?",
    [name, documento || null, role || null, areaId || null, photo || null, email || null, telefono || null, genero || null, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: Number(id), name, documento: documento || null, role: role || null, areaId: areaId || null, photo: photo || null, email: email || null, telefono: telefono || null, genero: genero || null });
    }
  );
});

app.delete("/api/areas/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM areas WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: Number(id) });
  });
});

app.delete("/api/colaboradores/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM colaboradores WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: Number(id) });
  });
});

// -------------------- Novedades --------------------
app.get("/api/novedades", (req, res) => {
  const { estado } = req.query;
  let sql = "SELECT * FROM novedades";
  const params = [];

  if (estado && estado !== "todas") {
    sql += " WHERE estado = ?";
    params.push(estado);
  }

  sql += " ORDER BY id DESC";

  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post("/api/novedades", (req, res) => {
  const { tipo, titulo, descripcion, fechaInicio, fechaFin } = req.body;

  if (!tipo) return res.status(400).json({ error: "El tipo es obligatorio." });
  if (!titulo) return res.status(400).json({ error: "El título es obligatorio." });

  db.run(
    `INSERT INTO novedades (tipo, titulo, descripcion, fechaInicio, fechaFin, estado, justificacionRechazo, updatedAt)
     VALUES (?, ?, ?, ?, ?, 'pendiente', NULL, datetime('now','localtime'))`,
    [tipo, titulo, descripcion || null, fechaInicio || null, fechaFin || null],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      db.get("SELECT * FROM novedades WHERE id = ?", [this.lastID], (err2, row) => {
        if (err2) return res.status(500).json({ error: err2.message });
        res.json(row);
      });
    }
  );
});

app.put("/api/novedades/:id/aprobar", (req, res) => {
  const { id } = req.params;

  db.run(
    `UPDATE novedades
     SET estado = 'aprobada',
         justificacionRechazo = NULL,
         updatedAt = datetime('now','localtime')
     WHERE id = ?`,
    [id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      db.get("SELECT * FROM novedades WHERE id = ?", [id], (err2, row) => {
        if (err2) return res.status(500).json({ error: err2.message });
        res.json(row);
      });
    }
  );
});

app.put("/api/novedades/:id/rechazar", (req, res) => {
  const { id } = req.params;
  const { justificacion } = req.body;

  if (!justificacion || !justificacion.trim()) {
    return res.status(400).json({ error: "La justificación de rechazo es obligatoria." });
  }

  db.run(
    `UPDATE novedades
     SET estado = 'rechazada',
         justificacionRechazo = ?,
         updatedAt = datetime('now','localtime')
     WHERE id = ?`,
    [justificacion, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      db.get("SELECT * FROM novedades WHERE id = ?", [id], (err2, row) => {
        if (err2) return res.status(500).json({ error: err2.message });
        res.json(row);
      });
    }
  );
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend corriendo en http://localhost:${PORT}`);
});

