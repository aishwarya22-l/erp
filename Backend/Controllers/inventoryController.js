import db from "../Config/db.js";

export const getInventory = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT i.*, v.name AS vendor_name
       FROM inventory i
       LEFT JOIN vendors v ON i.vendor_id = v.id
       ORDER BY i.created_at DESC`
    );
    res.json(rows);
  } catch (error) {
    console.error("Get inventory error", error);
    res.status(500).json({ error: "Failed to load inventory" });
  }
};

export const getInventoryItem = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM inventory WHERE id = ?", [req.params.id]);
    if (!rows.length) {
      return res.status(404).json({ error: "Inventory item not found" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error("Get inventory item error", error);
    res.status(500).json({ error: "Failed to load inventory item" });
  }
};

export const createInventoryItem = async (req, res) => {
  const { product_name, quantity, price } = req.body;
  if (!product_name || quantity === undefined || price === undefined) {
    return res.status(400).json({ error: "Product name, quantity, and price are required" });
  }

  try {
    const [result] = await db.query(
      "INSERT INTO inventory (product_name, quantity, price) VALUES (?, ?, ?)",
      [product_name, quantity, price]
    );
    res.status(201).json({ id: result.insertId, product_name, quantity, price });
  } catch (error) {
    console.error("Create inventory item error", error);
    res.status(500).json({ error: "Failed to create inventory item" });
  }
};

export const updateInventoryItem = async (req, res) => {
  const { product_name, quantity, price } = req.body;
  try {
    const [result] = await db.query(
      "UPDATE inventory SET product_name = ?, quantity = ?, price = ? WHERE id = ?",
      [product_name, quantity, price, req.params.id]
    );
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Inventory item not found" });
    }
    res.json({ id: Number(req.params.id), product_name, quantity, price });
  } catch (error) {
    console.error("Update inventory item error", error);
    res.status(500).json({ error: "Failed to update inventory item" });
  }
};

export const deleteInventoryItem = async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM inventory WHERE id = ?", [req.params.id]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Inventory item not found" });
    }
    res.json({ message: "Inventory item deleted" });
  } catch (error) {
    console.error("Delete inventory item error", error);
    res.status(500).json({ error: "Failed to delete inventory item" });
  }
};
