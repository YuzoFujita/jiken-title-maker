export default function Words({ words, onSelect }) {
  const common = words.filter((item) => item.common);
  return (
    <div>
      <p>頻出: {common.length}件</p>
      {common.map((wordObj) => (
        <Word key={wordObj.id} wordObj={wordObj} onSelect={onSelect} />
      ))}
      <p>単語: {words.length}件</p>
    </div>
  );
}

function Word({ wordObj, onSelect }) {
  return <span onClick={() => onSelect(wordObj)}>{wordObj.word}</span>;
}
