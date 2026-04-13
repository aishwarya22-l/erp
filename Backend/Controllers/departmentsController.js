import db from "../Config/db.js";

export const getDepartments = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM departments ORDER BY created_at DESC");
    res.json(rows);
  } catch (error) {
    console.error("Get departments error", error);
    res.status(500).json({ error: "Failed to load departments" });
  }
};

export const getDepartment = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM departments WHERE id = ?", [req.params.id]);
    if (!rows.length) {
      return res.status(404).json({ error: "Department not found" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error("Get department error", error);
    res.status(500).json({ error: "Failed to load department" });
  }
};

export const createDepartment = async (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ error: "Department name is required" });
  }

  try {
    const [result] = await db.query(
      "INSERT INTO departments (name) VALUES (?)",
      [name]
    );
    res.status(201).json({ id: result.insertId, name });
  } catch (error) {
    console.error("Create department error", error);
    res.status(500).json({ error: "Failed to create department" });
  }
};

export const updateDepartment = async (req, res) => {
  const { name } = req.body;
  try {
    const [result] = await db.query(
      "UPDATE departments SET name = ? WHERE id = ?",
      [name, req.params.id]
    );
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Department not found" });
    }
    res.json({ id: Number(req.params.id), name });
  } catch (error) {
    console.error("Update department error", error);
    res.status(500).json({ error: "Failed to update department" });
  }
};

export const deleteDepartment = async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM departments WHERE id = ?", [req.params.id]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Department not found" });
    }
    res.json({ message: "Department deleted" });
  } catch (error) {
    console.error("Delete department error", error);
    res.status(500).json({ error: "Failed to delete department" });
  }
};
