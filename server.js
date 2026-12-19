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

//最新投稿を取得する
app.get("/api/entries", async (req, res) => {
  const entries = await db("entries").orderBy("id", "desc").limit(100);
  const ids = entries.map((item) => item.id);
  const rows = await db("entry_words")
    .join("words", "entry_words.word_id", "words.id")
    .whereIn("entry_words.entry_id", ids)
    .orderBy("entry_words.position")
    .select("entry_words.entry_id", "words.word");
  const wordsByEntry = {};
  for (const row of rows) {
    if (!wordsByEntry[row.entry_id]) {
      wordsByEntry[row.entry_id] = [];
    }
    wordsByEntry[row.entry_id].push(row.word);
  }
  const result = entries.map((item) => ({
    ...item,
    title: wordsByEntry[item.id].join(""),
  }));
  res.json(result);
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
  try {
    const rows = await db("words").whereIn("id", word_ids);
    if (rows.length !== new Set(word_ids).size) {
      return res.status(400).json({ message: "your entry is bad" });
    }
    //DBへ追加
    const entry = await db.transaction(async (trx) => {
      //entriesへの追加
      const [entries] = await trx("entries")
        .insert({ pen_name })
        .returning("*");
      //entry_wordsへのデータ準備
      const rows = word_ids.map((word_id, i) => ({
        entry_id: entries.id,
        word_id: word_ids[i],
        position: i,
      }));
      //entry_wordsへの追加
      await trx("entry_words").insert(rows);
      //entriesを外に出す
      return entries;
    });
    res.status(201).json(entry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "server error" });
  }
});

//いいね機能
app.patch("/api/entries/:id/like", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: "your request is bad" });
  }
  try {
    const target = await db("entries").where("id", id);
    if (target.length === 0) {
      return res.status(404).json({ message: "your request_id is not exist" });
    }
    //DBへ追加
    await db("entries").where("id", id).increment("likes", 1);
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "server error" });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;
