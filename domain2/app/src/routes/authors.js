const { Router } = require("express");
const pool = require("../db");

const router = Router();

router.get("/", async (_req, res) => {
  const { rows } = await pool.query('SELECT * FROM authors ORDER BY "lastName"');
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM authors WHERE id = $1", [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: "Not found" });
  res.json(rows[0]);
});

router.post("/", async (req, res) => {
  const { firstName, lastName } = req.body;
  const { rows } = await pool.query(
    'INSERT INTO authors ("firstName", "lastName") VALUES ($1, $2) RETURNING *',
    [firstName, lastName]
  );
  res.status(201).json(rows[0]);
});

router.put("/:id", async (req, res) => {
  const { firstName, lastName } = req.body;
  const { rows } = await pool.query(
    'UPDATE authors SET "firstName" = $1, "lastName" = $2 WHERE id = $3 RETURNING *',
    [firstName, lastName, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: "Not found" });
  res.json(rows[0]);
});

router.delete("/:id", async (req, res) => {
  await pool.query("DELETE FROM authors WHERE id = $1", [req.params.id]);
  res.status(204).send();
});

module.exports = router;
