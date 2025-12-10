const express = require("express");
const db = require("../db");

const router = express.Router();

router.post("/", (req, res) => {
  const { items = [], customer } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res
      .status(400)
      .json({ message: "Selecciona al menos una pizza para ordenar" });
  }

  if (
    !customer ||
    !customer.name ||
    !customer.phone ||
    !customer.address ||
    typeof customer.name !== "string"
  ) {
    return res.status(400).json({
      message: "Completa nombre, teléfono y dirección para continuar",
    });
  }

  const total = items.reduce(
    (acc, item) => acc + Number(item.price) * Number(item.quantity || 1),
    0,
  );

  const stmt = db.prepare(
    `INSERT INTO orders (customer_name, phone, address, items_json, total, status)
     VALUES (?, ?, ?, ?, ?, 'pendiente')`,
  );

  const info = stmt.run(
    customer.name.trim(),
    customer.phone.trim(),
    customer.address.trim(),
    JSON.stringify(items),
    total,
  );

  return res.status(201).json({ id: info.lastInsertRowid, total });
});

module.exports = router;

