const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/tasks", async (req, res) => {
  const result = await pool.query("SELECT * FROM tasks ORDER BY id");
  res.json(result.rows);
});

app.post("/tasks", async (req, res) => {
  const { title } = req.body;
  await pool.query("INSERT INTO tasks (title) VALUES ($1)", [title]);
  res.json({ message: "Task added" });
});
app.put("/tasks/:id", async (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;

  await pool.query(
    "UPDATE tasks SET completed = $1 WHERE id = $2",
    [completed, id]
  );

  res.json({ message: "Task updated" });
});
app.delete("/tasks/:id", async (req, res) => {
  const { id } = req.params;

  await pool.query(
    "DELETE FROM tasks WHERE id = $1",
    [id]
  );

  res.json({ message: "Task deleted" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
