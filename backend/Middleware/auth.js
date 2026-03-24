const jwt = require("jsonwebtoken");
const pool = require("../config/db");

async function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ msg: "Token manquant" });

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "Token invalide" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretkey");
    
    // Vérifier si c'est admin
    const result = await pool.query("SELECT * FROM admin WHERE id=$1", [decoded.id]);
    if (result.rows.length > 0) {
      req.user = { id: decoded.id, email: decoded.email, is_admin: true };
    } else {
      req.user = { id: decoded.id, is_admin: false };
    }

    next();
  } catch (err) {
    return res.status(403).json({ msg: "Token expiré ou incorrect" });
  }
}

module.exports = verifyToken;
