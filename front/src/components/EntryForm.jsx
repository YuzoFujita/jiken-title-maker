import { useState } from "react";
import Words from "./Words";

export default function EntryForm({ words }) {
  const [selected, setSelected] = useState([]);
  const addWord = (wordObj) => {
    setSelected([...selected, wordObj]);
  };
  return (
    <div>
      {selected.map((item, i) => (
        <span key={i}>{item.word}</span>
      ))}
      <Words words={words} onSelect={addWord} />
      <p>選択中: {selected.length}個</p>
    </div>
  );
}
