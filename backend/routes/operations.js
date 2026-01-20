const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM operations");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

module.exports = router;
