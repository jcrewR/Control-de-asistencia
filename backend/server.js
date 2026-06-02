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
  const { name, role, areaId, photo } = req.body;
  if (!name) return res.status(400).json({ error: "El nombre es obligatorio." });

  db.run(
    "INSERT INTO colaboradores (name, role, areaId, photo) VALUES (?, ?, ?, ?)",
    [name, role || null, areaId || null, photo || null],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, name, role: role || null, areaId: areaId || null, photo: photo || null });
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
  const { name, role, areaId, photo } = req.body;
  db.run(
    "UPDATE colaboradores SET name = ?, role = ?, areaId = ?, photo = ? WHERE id = ?",
    [name, role || null, areaId || null, photo || null, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: Number(id), name, role: role || null, areaId: areaId || null, photo: photo || null });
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

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend corriendo en http://localhost:${PORT}`);
});
