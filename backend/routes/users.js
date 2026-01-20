const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// 🔹 Register
router.post("/register", async (req, res) => {
  const { nom, email, password, cin, telephone, date_naissance, adresse } = req.body;
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await pool.query(
      `INSERT INTO users (nom, email, password, cin, telephone, date_naissance, adresse)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [nom, email, hashedPassword, cin, telephone, date_naissance, adresse]
    );

    res.json(newUser.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
});

// 🔹 Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await pool.query("SELECT * FROM users WHERE email=$1", [email]);
    if (user.rows.length === 0) return res.status(400).json({ msg: "Utilisateur non trouvé" });

    const validPassword = await bcrypt.compare(password, user.rows[0].password);
    if (!validPassword) return res.status(400).json({ msg: "Mot de passe invalide" });

    const token = jwt.sign({ id: user.rows[0].id }, process.env.JWT_SECRET || "secretkey", { expiresIn: "1h" });

    res.json({ token, user: {
      id: user.rows[0].id,
      nom: user.rows[0].nom,
      email: user.rows[0].email,
      cin: user.rows[0].cin,
      telephone: user.rows[0].telephone,
      date_naissance: user.rows[0].date_naissance,
      adresse: user.rows[0].adresse
    }});
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
});

// 🔹 GET tous les utilisateurs (sans mot de passe)
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, nom, email, cin, telephone, date_naissance, adresse FROM users ORDER BY nom ASC"
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
