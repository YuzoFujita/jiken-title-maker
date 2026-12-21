import { useState } from "react";
import Words from "./Words";

export default function EntryForm({ words, getEntries, setIsOpen }) {
  const [selected, setSelected] = useState([]);
  const [penname, setPenname] = useState("");
  const addWord = (wordObj) => {
    setSelected([...selected, wordObj]);
  };
  const delWord = () => {
    setSelected(selected.slice(0, -1));
  };
  const handleSubmit = async () => {
    const word_ids = selected.map((item) => item.id);
    const res = await fetch("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pen_name: penname, word_ids }),
    });
    if (res.ok) {
      setSelected([]);
      setPenname("");
      alert("投稿しました👌");
      getEntries();
      setIsOpen(false);
    } else {
      alert("投稿に失敗しました💦");
    }
  };

  return (
    <div>
      <div className="sticky-area">
        <div className="title-preview">
          {selected.length === 0
            ? "単語を選んでタイトルを作ろう"
            : selected.map((item, i) => <span key={i}>{item.word}</span>)}
        </div>
        <div className="preview-actions">
          <button id="backWord" onClick={delWord}>
            ひとつ戻る
          </button>
        </div>
      </div>
      <div className="form-row">
        <input
          maxLength={20}
          placeholder="ペンネーム入力"
          value={penname}
          onChange={(e) => setPenname(e.target.value)}
        />
        <button onClick={handleSubmit}>投稿する</button>
      </div>
      <Words words={words} onSelect={addWord} />
    </div>
  );
}
