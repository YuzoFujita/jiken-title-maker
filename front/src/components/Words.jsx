import { useState } from "react";

export default function Words({ words, onSelect }) {
  const [selectedYear, setSelectedYear] = useState(1996);
  const common = words.filter((item) => item.common);
  const particle = words.filter((item) => item.particle);
  const years = words.map((item) => item.year);
  const uniqueYears = [...new Set(years)];
  const yearWords = words.filter((item) => item.year === selectedYear);
  const episodes = yearWords.map((item) => item.episode);
  const uniqueEpisodes = [...new Set(episodes)];
  const [inputWord, setInputWord] = useState("");
  const searchResults = words.filter((item) =>
    inputWord && item.year !== null ? item.word.includes(inputWord) : false,
  );

  return (
    <div className="words-area">
      <p>頻出</p>
      {common.map((wordObj) => (
        <Word key={wordObj.id} wordObj={wordObj} onSelect={onSelect} />
      ))}
      <p>つなぎ</p>
      {particle.map((wordObj) => (
        <Word key={wordObj.id} wordObj={wordObj} onSelect={onSelect} />
      ))}
      <p>年から探す</p>
      <div className="search-actions">
        <input
          placeholder="単語検索"
          value={inputWord}
          onChange={(e) => setInputWord(e.target.value)}
          type="search"
          id="site-search"
          name="q"
        />
        <div className="result-window">
          {searchResults.map((item) => (
            <div
              key={item.id}
            >{`${item.word}: ${item.year}年 ${item.episode}話`}</div>
          ))}
          {inputWord && searchResults.length === 0 && (
            <p>年別の一覧には、見つかりません</p>
          )}
        </div>
      </div>
      <select
        value={selectedYear}
        onChange={(e) => setSelectedYear(Number(e.target.value))}
      >
        {uniqueYears.map((item) => (
          <option key={item} value={item}>
            {item}年
          </option>
        ))}
      </select>
      {uniqueEpisodes.map((item) => (
        <div key={item}>
          第{item}話:{" "}
          {yearWords
            .filter((i) => i.episode === item)
            .map((i) => (
              <Word key={i.id} wordObj={i} onSelect={onSelect} />
            ))}
        </div>
      ))}
    </div>
  );
}

function Word({ wordObj, onSelect }) {
  return (
    <button className="word-button" onClick={() => onSelect(wordObj)}>
      {wordObj.word.trim() ? wordObj.word : "<スペース>"}
    </button>
  );
}
