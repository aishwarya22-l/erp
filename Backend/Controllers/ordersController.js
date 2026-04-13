import db from "../Config/db.js";

export const getOrders = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT o.id, o.vendor_id, v.name AS vendor, o.status, o.amount, o.created_at
       FROM orders o
       JOIN vendors v ON o.vendor_id = v.id
       ORDER BY o.created_at DESC`
    );
    res.json(rows);
  } catch (error) {
    console.error("Get orders error", error);
    res.status(500).json({ error: "Failed to load orders" });
  }
};

export const getOrder = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM orders WHERE id = ?", [req.params.id]);
    if (!rows.length) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error("Get order error", error);
    res.status(500).json({ error: "Failed to load order" });
  }
};

export const createOrder = async (req, res) => {
  const { vendor_id, status, amount } = req.body;
  if (!vendor_id || !status || amount === undefined) {
    return res.status(400).json({ error: "Vendor, status, and amount are required" });
  }

  try {
    const [result] = await db.query(
      "INSERT INTO orders (vendor_id, status, amount) VALUES (?, ?, ?)",
      [vendor_id, status, amount]
    );
    res.status(201).json({ id: result.insertId, vendor_id, status, amount });
  } catch (error) {
    console.error("Create order error", error);
    res.status(500).json({ error: "Failed to create order" });
  }
};

export const updateOrder = async (req, res) => {
  const { vendor_id, status, amount } = req.body;
  try {
    const [result] = await db.query(
      "UPDATE orders SET vendor_id = ?, status = ?, amount = ? WHERE id = ?",
      [vendor_id, status, amount, req.params.id]
    );
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json({ id: Number(req.params.id), vendor_id, status, amount });
  } catch (error) {
    console.error("Update order error", error);
    res.status(500).json({ error: "Failed to update order" });
  }
};

export const deleteOrder = async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM orders WHERE id = ?", [req.params.id]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json({ message: "Order deleted" });
  } catch (error) {
    console.error("Delete order error", error);
    res.status(500).json({ error: "Failed to delete order" });
  }
};
