import "./App.css";
import { useEffect, useState } from "react";
import EntryList from "./components/EntryList";
import Words from "./components/Words";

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
      <Words words={words} />
      <EntryList />
    </div>
  );
}

export default App;
