import db from "../Config/db.js";

export const getFinance = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM finance ORDER BY created_at DESC");
    res.json(rows);
  } catch (error) {
    console.error("Get finance error", error);
    res.status(500).json({ error: "Failed to load finance records" });
  }
};

export const getFinanceItem = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM finance WHERE id = ?", [req.params.id]);
    if (!rows.length) {
      return res.status(404).json({ error: "Finance record not found" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error("Get finance item error", error);
    res.status(500).json({ error: "Failed to load finance record" });
  }
};

export const createFinance = async (req, res) => {
  const { type, amount, description } = req.body;
  if (!type || amount === undefined) {
    return res.status(400).json({ error: "Type and amount are required" });
  }

  try {
    const [result] = await db.query(
      "INSERT INTO finance (type, amount, description) VALUES (?, ?, ?)",
      [type, amount, description || ""]
    );
    res.status(201).json({ id: result.insertId, type, amount, description });
  } catch (error) {
    console.error("Create finance error", error);
    res.status(500).json({ error: "Failed to create finance record" });
  }
};

export const updateFinance = async (req, res) => {
  const { type, amount, description } = req.body;

  try {
    const [result] = await db.query(
      "UPDATE finance SET type = ?, amount = ?, description = ? WHERE id = ?",
      [type, amount, description || "", req.params.id]
    );
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Finance record not found" });
    }
    res.json({ id: Number(req.params.id), type, amount, description });
  } catch (error) {
    console.error("Update finance error", error);
    res.status(500).json({ error: "Failed to update finance record" });
  }
};

export const deleteFinance = async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM finance WHERE id = ?", [req.params.id]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Finance record not found" });
    }
    res.json({ message: "Finance record deleted" });
  } catch (error) {
    console.error("Delete finance error", error);
    res.status(500).json({ error: "Failed to delete finance record" });
  }
};
