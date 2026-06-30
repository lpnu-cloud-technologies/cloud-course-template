const { Router } = require("express");
const pool = require("../db");

const router = Router();

router.get("/", async (_req, res) => {
  const { rows } = await pool.query("SELECT * FROM courses ORDER BY title");
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM courses WHERE id = $1", [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: "Not found" });
  res.json(rows[0]);
});

router.post("/", async (req, res) => {
  const { title, authorId, length, category } = req.body;
  const { rows } = await pool.query(
    'INSERT INTO courses (title, "authorId", length, category) VALUES ($1, $2, $3, $4) RETURNING *',
    [title, authorId, length, category]
  );
  res.status(201).json(rows[0]);
});

router.put("/:id", async (req, res) => {
  const { title, authorId, length, category } = req.body;
  const { rows } = await pool.query(
    'UPDATE courses SET title = $1, "authorId" = $2, length = $3, category = $4 WHERE id = $5 RETURNING *',
    [title, authorId, length, category, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: "Not found" });
  res.json(rows[0]);
});

router.delete("/:id", async (req, res) => {
  await pool.query("DELETE FROM courses WHERE id = $1", [req.params.id]);
  res.status(204).send();
});

module.exports = router;
