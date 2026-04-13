import db from "../Config/db.js";

export const getRoles = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM roles ORDER BY created_at DESC");
    res.json(rows);
  } catch (error) {
    console.error("Get roles error", error);
    res.status(500).json({ error: "Failed to load roles" });
  }
};

export const getRole = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM roles WHERE id = ?", [req.params.id]);
    if (!rows.length) {
      return res.status(404).json({ error: "Role not found" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error("Get role error", error);
    res.status(500).json({ error: "Failed to load role" });
  }
};

export const createRole = async (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ error: "Role name is required" });
  }

  try {
    const [result] = await db.query(
      "INSERT INTO roles (name) VALUES (?)",
      [name]
    );
    res.status(201).json({ id: result.insertId, name });
  } catch (error) {
    console.error("Create role error", error);
    res.status(500).json({ error: "Failed to create role" });
  }
};

export const updateRole = async (req, res) => {
  const { name } = req.body;
  try {
    const [result] = await db.query(
      "UPDATE roles SET name = ? WHERE id = ?",
      [name, req.params.id]
    );
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Role not found" });
    }
    res.json({ id: Number(req.params.id), name });
  } catch (error) {
    console.error("Update role error", error);
    res.status(500).json({ error: "Failed to update role" });
  }
};

export const deleteRole = async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM roles WHERE id = ?", [req.params.id]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Role not found" });
    }
    res.json({ message: "Role deleted" });
  } catch (error) {
    console.error("Delete role error", error);
    res.status(500).json({ error: "Failed to delete role" });
  }
};
