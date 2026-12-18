export default function Words({ words }) {
  const common = words.filter((item) => item.common);
  return (
    <div>
      <p>頻出: {common.length}件</p>
      {common.map((wordObj) => (
        <Word key={wordObj.id} wordObj={wordObj} />
      ))}
      <p>単語: {words.length}件</p>
    </div>
  );
}

function Word({ wordObj }) {
  return <span>{wordObj.word}</span>;
}
