const path = require("path");
const express = require("express");
const db = require("./db");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "/public")));

app.get("/api/words", async (req, res) => {
  const words = await db("words").select();
  res.json(words);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
