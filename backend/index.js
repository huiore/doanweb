const db = require("./db");
const express = require("express");
const app = express();

app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// ✅ API flights (đặt trước listen)
app.get("/flights", (req, res) => {
  db.query("SELECT * FROM flights", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

// start server (luôn để cuối)
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});