import db from "../Config/db.js";

export const getOrders = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT o.id, o.vendor_id, v.name AS vendor, o.customer_name, o.customer_email, o.status, o.total_amount, o.created_at
       FROM orders o
       LEFT JOIN vendors v ON o.vendor_id = v.id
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
    const [items] = await db.query(
      `SELECT oi.id, oi.inventory_id, i.product_name, oi.quantity, oi.unit_price
       FROM order_items oi
       JOIN inventory i ON oi.inventory_id = i.id
       WHERE oi.order_id = ?`,
      [req.params.id]
    );
    res.json({ ...rows[0], items });
  } catch (error) {
    console.error("Get order error", error);
    res.status(500).json({ error: "Failed to load order" });
  }
};

export const createOrder = async (req, res) => {
  const { vendor_id, customer_name, customer_email, items } = req.body;
  if (!customer_name || !customer_email || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Customer details and items are required" });
  }

  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    let totalAmount = 0;
    for (const item of items) {
      if (!item.inventory_id || !item.quantity || item.quantity <= 0) {
        throw new Error("Each item requires inventory_id and positive quantity");
      }
      const [[inventoryItem]] = await connection.query("SELECT id, quantity, price FROM inventory WHERE id = ?", [item.inventory_id]);
      if (!inventoryItem) {
        throw new Error(`Inventory item ${item.inventory_id} not found`);
      }
      if (inventoryItem.quantity < item.quantity) {
        throw new Error(`Insufficient stock for ${inventoryItem.id}`);
      }
      totalAmount += Number(inventoryItem.price) * Number(item.quantity);
      await connection.query("UPDATE inventory SET quantity = quantity - ? WHERE id = ?", [item.quantity, item.inventory_id]);
    }

    const [orderResult] = await connection.query(
      "INSERT INTO orders (vendor_id, customer_name, customer_email, status, total_amount) VALUES (?, ?, ?, ?, ?)",
      [vendor_id || null, customer_name, customer_email, "pending", totalAmount]
    );
    const orderId = orderResult.insertId;

    for (const item of items) {
      const [[inventoryItem]] = await connection.query("SELECT price FROM inventory WHERE id = ?", [item.inventory_id]);
      await connection.query(
        "INSERT INTO order_items (order_id, inventory_id, quantity, unit_price) VALUES (?, ?, ?, ?)",
        [orderId, item.inventory_id, item.quantity, inventoryItem.price]
      );
    }

    await connection.query(
      "INSERT INTO finance (type, amount, description, order_id, vendor_id) VALUES (?, ?, ?, ?, ?)",
      ["income", totalAmount, `Revenue from order ${orderId}`, orderId, vendor_id || null]
    );

    await connection.commit();
    res.status(201).json({ id: orderId, vendor_id, customer_name, customer_email, status: "pending", total_amount: totalAmount });
  } catch (error) {
    await connection.rollback();
    console.error("Create order error", error);
    res.status(500).json({ error: error.message || "Failed to create order" });
  } finally {
    connection.release();
  }
};

export const updateOrder = async (req, res) => {
  const { vendor_id, customer_name, customer_email, status, total_amount } = req.body;
  try {
    const [result] = await db.query(
      "UPDATE orders SET vendor_id = ?, customer_name = ?, customer_email = ?, status = ?, total_amount = ? WHERE id = ?",
      [vendor_id || null, customer_name, customer_email, status, total_amount, req.params.id]
    );
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json({ message: "Order updated" });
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
