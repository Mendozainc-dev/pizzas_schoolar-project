const express = require("express");

const router = express.Router();

router.get("/", function (_req, res) {
  res.json({ status: "ok" });
});

module.exports = router;
