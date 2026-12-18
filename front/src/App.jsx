import "./App.css";
import { useEffect, useState } from "react";
import EntryList from "./components/EntryList";

function App() {
  const [words, setwords] = useState([]);
  useEffect(() => {
    const getWords = async () => {
      const res = await fetch("/api/words");
      const data = await res.json();
      setwords(data);
    };
    getWords();
  }, []);

  return (
    <div className="App">
      <EntryList />
      <p>単語: {words.length}件</p>
    </div>
  );
}

export default App;
