const express = require("express");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const db = require("../db");

const router = express.Router();

const createToken = (adminId) => {
  const token = crypto.randomUUID();
  db.prepare(
    "INSERT INTO admin_tokens (token, admin_id) VALUES (?, ?)",
  ).run(token, adminId);
  return token;
};

const getAdminByToken = (token) => {
  if (!token) return null;
  const stmt = db.prepare(
    `SELECT admins.id, admins.username
     FROM admin_tokens
     JOIN admins ON admins.id = admin_tokens.admin_id
     WHERE admin_tokens.token = ?`,
  );
  return stmt.get(token);
};

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Usuario y contraseña requeridos" });
  }

  const admin = db
    .prepare("SELECT id, password_hash FROM admins WHERE username = ?")
    .get(username);

  if (!admin) {
    return res.status(401).json({ message: "Credenciales incorrectas" });
  }

  const passwordMatch = bcrypt.compareSync(password, admin.password_hash);

  if (!passwordMatch) {
    return res.status(401).json({ message: "Credenciales incorrectas" });
  }

  const token = createToken(admin.id);
  return res.json({ token });
});

router.get("/orders", (req, res) => {
  const token = req.header("x-admin-token");
  const admin = getAdminByToken(token);

  if (!admin) {
    return res.status(401).json({ message: "Token inválido" });
  }

  const orders = db
    .prepare(
      `SELECT id, customer_name, phone, address, items_json, total, status, created_at
       FROM orders
       ORDER BY created_at DESC`,
    )
    .all()
    .map((order) => ({
      ...order,
      items: JSON.parse(order.items_json),
      status: order.status || 'pendiente',
    }));

  return res.json({ orders });
});

router.patch("/orders/:id/status", (req, res) => {
  const token = req.header("x-admin-token");
  const admin = getAdminByToken(token);

  if (!admin) {
    return res.status(401).json({ message: "Token inválido" });
  }

  const { id } = req.params;
  const { status } = req.body;

  if (!status || !['pendiente', 'enviado'].includes(status)) {
    return res.status(400).json({ message: "Estado inválido. Debe ser 'pendiente' o 'enviado'" });
  }

  const stmt = db.prepare("UPDATE orders SET status = ? WHERE id = ?");
  const result = stmt.run(status, id);

  if (result.changes === 0) {
    return res.status(404).json({ message: "Pedido no encontrado" });
  }

  return res.json({ message: "Estado actualizado correctamente" });
});

module.exports = router;

