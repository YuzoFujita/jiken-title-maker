import "./App.css";
import { useEffect, useState } from "react";
import EntryList from "./components/EntryList";
import EntryForm from "./components/EntryForm";

function App() {
  const [words, setwords] = useState([]);
  const [entries, setEntries] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const getEntries = async () => {
    const res = await fetch("/api/entries");
    const data = await res.json();
    setEntries(data);
  };
  useEffect(() => {
    const getWords = async () => {
      const res = await fetch("/api/words");
      const data = await res.json();
      setwords(data);
    };
    getWords();
  }, []);
  useEffect(() => {
    getEntries();
  }, []);

  return (
    <div className="App">
      <header className="app-header">
        <h1>某探偵風 事件メーカー</h1>
        <div className="header-notice">
          <p>非公式ファンツール</p>
          <p className="header-notice-sub">
            実在の人物名・個人情報は入力しないでください
          </p>
        </div>
      </header>
      <button className="toggle-button" onClick={() => setIsOpen(!isOpen)}>
        {!isOpen ? "新しい事件を作成する✍" : "投稿一覧に戻る🔙"}
      </button>
      {isOpen ? (
        <EntryForm
          words={words}
          getEntries={getEntries}
          setIsOpen={setIsOpen}
        />
      ) : (
        <EntryList entries={entries} getEntries={getEntries} />
      )}
    </div>
  );
}

export default App;
