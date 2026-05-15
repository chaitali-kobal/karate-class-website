const db = require("../db");

// Place order
exports.placeOrder = (req, res) => {
  const {
    student_id, first_name, last_name, email, phone,
    address, city, state, pincode, payment_method,
    subtotal, shipping, total, items
  } = req.body;

  const orderSql = `
    INSERT INTO orders (student_id, first_name, last_name, email, phone,
    address, city, state, pincode, payment_method, subtotal, shipping, total)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)
  `;

  db.query(orderSql, [
    student_id || null, first_name, last_name, email, phone,
    address, city, state, pincode, payment_method || 'COD',
    subtotal, shipping, total
  ], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    const orderId = result.insertId;
    const itemSql = `INSERT INTO order_items (order_id, product_id, product_name, price, quantity, size) VALUES ?`;
    const itemValues = items.map((item) => [
      orderId, item.product_id, item.name, item.price, item.quantity, item.size || ''
    ]);

    db.query(itemSql, [itemValues], (err2) => {
      if (err2) return res.status(500).json({ error: err2.message });
      res.json({ message: "Order placed successfully", orderId });
    });
  });
};

// Get all orders (Admin)
exports.getAllOrders = (req, res) => {
  const sql = `
    SELECT o.*, GROUP_CONCAT(oi.product_name SEPARATOR ', ') as products
    FROM orders o
    LEFT JOIN order_items oi ON o.id = oi.order_id
    GROUP BY o.id
    ORDER BY o.created_at DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Update order status (Admin)
exports.updateOrderStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  db.query("UPDATE orders SET status=? WHERE id=?", [status, id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Order status updated" });
  });
};
