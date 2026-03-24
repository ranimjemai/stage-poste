require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("🚀 Server running"));

app.use("/api/admin", require("./routes/admin"));
app.use("/api", require("./routes/demandes"));
app.use("/api/users", require("./routes/users"));

app.listen(5000, () =>
  console.log("🚀 Server running on http://localhost:5000")
);
