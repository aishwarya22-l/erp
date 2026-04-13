import db from "../Config/db.js";

export const getVendors = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM vendors ORDER BY created_at DESC");
    res.json(rows);
  } catch (error) {
    console.error("Get vendors error", error);
    res.status(500).json({ error: "Failed to load vendors" });
  }
};

export const getVendor = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM vendors WHERE id = ?", [req.params.id]);
    if (!rows.length) {
      return res.status(404).json({ error: "Vendor not found" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error("Get vendor error", error);
    res.status(500).json({ error: "Failed to load vendor" });
  }
};

export const createVendor = async (req, res) => {
  const { name, contact } = req.body;
  if (!name || !contact) {
    return res.status(400).json({ error: "Name and contact are required" });
  }

  try {
    const [result] = await db.query(
      "INSERT INTO vendors (name, contact) VALUES (?, ?)",
      [name, contact]
    );
    res.status(201).json({ id: result.insertId, name, contact });
  } catch (error) {
    console.error("Create vendor error", error);
    res.status(500).json({ error: "Failed to create vendor" });
  }
};

export const updateVendor = async (req, res) => {
  const { name, contact } = req.body;
  try {
    const [result] = await db.query(
      "UPDATE vendors SET name = ?, contact = ? WHERE id = ?",
      [name, contact, req.params.id]
    );
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Vendor not found" });
    }
    res.json({ id: Number(req.params.id), name, contact });
  } catch (error) {
    console.error("Update vendor error", error);
    res.status(500).json({ error: "Failed to update vendor" });
  }
};

export const deleteVendor = async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM vendors WHERE id = ?", [req.params.id]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Vendor not found" });
    }
    res.json({ message: "Vendor deleted" });
  } catch (error) {
    console.error("Delete vendor error", error);
    res.status(500).json({ error: "Failed to delete vendor" });
  }
};
