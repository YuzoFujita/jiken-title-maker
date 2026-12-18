const path = require("path");
const express = require("express");
const db = require("./db");
const { timeStamp } = require("console");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "/public")));
app.use(express.json());

//すべての単語を取得する
app.get("/api/words", async (req, res) => {
  const words = await db("words").select();
  res.json(words);
});

//入力した内容を投稿する
app.post("/api/entries", async (req, res) => {
  const { pen_name, word_ids } = req.body;
  if (typeof pen_name !== "string" || pen_name.trim() === "") {
    return res.status(400).json({ message: "your entry is bad" });
  }
  if (pen_name.length >= 21) {
    return res.status(400).json({ message: "your entry is bad" });
  }
  if (!Array.isArray(word_ids) || word_ids.length === 0) {
    return res.status(400).json({ message: "your entry is bad" });
  }
  if (word_ids.length >= 21) {
    return res.status(400).json({ message: "your entry is bad" });
  }
  if (!word_ids.every((item) => Number.isInteger(item))) {
    return res.status(400).json({ message: "your entry is bad" });
  }
  const rows = await db("words").whereIn("id", word_ids);
  if (rows.length !== new Set(word_ids).size) {
    return res.status(400).json({ message: "your entry is bad" });
  }
  await db.transaction(async (trx) => {
    const [entries] = await trx("entries").insert({ pen_name }).returning("*");
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
