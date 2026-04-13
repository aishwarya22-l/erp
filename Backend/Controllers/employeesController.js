import db from "../Config/db.js";

export const getEmployees = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM employees ORDER BY created_at DESC");
    res.json(rows);
  } catch (error) {
    console.error("Get employees error", error);
    res.status(500).json({ error: "Failed to load employees" });
  }
};

export const getEmployee = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM employees WHERE id = ?", [req.params.id]);
    if (!rows.length) {
      return res.status(404).json({ error: "Employee not found" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error("Get employee error", error);
    res.status(500).json({ error: "Failed to load employee" });
  }
};

export const createEmployee = async (req, res) => {
  const { name, email, department, salary } = req.body;
  if (!name || !email || !department || salary === undefined) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const [result] = await db.query(
      "INSERT INTO employees (name, email, department, salary) VALUES (?, ?, ?, ?)",
      [name, email, department, salary]
    );
    res.status(201).json({ id: result.insertId, name, email, department, salary });
  } catch (error) {
    console.error("Create employee error", error);
    res.status(500).json({ error: "Failed to create employee" });
  }
};

export const updateEmployee = async (req, res) => {
  const { name, email, department, salary } = req.body;
  try {
    const [result] = await db.query(
      "UPDATE employees SET name = ?, email = ?, department = ?, salary = ? WHERE id = ?",
      [name, email, department, salary, req.params.id]
    );
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Employee not found" });
    }
    res.json({ id: Number(req.params.id), name, email, department, salary });
  } catch (error) {
    console.error("Update employee error", error);
    res.status(500).json({ error: "Failed to update employee" });
  }
};

export const deleteEmployee = async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM employees WHERE id = ?", [req.params.id]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Employee not found" });
    }
    res.json({ message: "Employee deleted" });
  } catch (error) {
    console.error("Delete employee error", error);
    res.status(500).json({ error: "Failed to delete employee" });
  }
};
