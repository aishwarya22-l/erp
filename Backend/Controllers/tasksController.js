import db from "../Config/db.js";

export const getTasks = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT t.id, t.title, t.assigned_to, u.name AS assigned_name, t.status, t.created_at
       FROM tasks t
       LEFT JOIN users u ON t.assigned_to = u.id
       ORDER BY t.created_at DESC`
    );
    res.json(rows);
  } catch (error) {
    console.error("Get tasks error", error);
    res.status(500).json({ error: "Failed to load tasks" });
  }
};

export const getTask = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM tasks WHERE id = ?", [req.params.id]);
    if (!rows.length) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error("Get task error", error);
    res.status(500).json({ error: "Failed to load task" });
  }
};

export const createTask = async (req, res) => {
  const { title, assigned_to, status } = req.body;
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  try {
    const [result] = await db.query(
      "INSERT INTO tasks (title, assigned_to, status) VALUES (?, ?, ?)",
      [title, assigned_to || null, status || "pending"]
    );
    res.status(201).json({ id: result.insertId, title, assigned_to: assigned_to || null, status: status || "pending" });
  } catch (error) {
    console.error("Create task error", error);
    res.status(500).json({ error: "Failed to create task" });
  }
};

export const updateTask = async (req, res) => {
  const { title, assigned_to, status } = req.body;
  try {
    const [result] = await db.query(
      "UPDATE tasks SET title = ?, assigned_to = ?, status = ? WHERE id = ?",
      [title, assigned_to || null, status || "pending", req.params.id]
    );
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.json({ id: Number(req.params.id), title, assigned_to: assigned_to || null, status: status || "pending" });
  } catch (error) {
    console.error("Update task error", error);
    res.status(500).json({ error: "Failed to update task" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM tasks WHERE id = ?", [req.params.id]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.json({ message: "Task deleted" });
  } catch (error) {
    console.error("Delete task error", error);
    res.status(500).json({ error: "Failed to delete task" });
  }
};
