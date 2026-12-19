export default function EntryList({ entries, getEntries }) {
  return (
    <div>
      {entries.map((item) => (
        <Entry key={item.id} entry={item} getEntries={getEntries} />
      ))}
    </div>
  );
}

function Entry({ entry, getEntries }) {
  const handleLike = async () => {
    const res = await fetch(`/api/entries/${entry.id}/like`, {
      method: "PATCH",
    });
    if (res.ok) {
      getEntries();
    }
  };
  return (
    <div className="entry-card">
      <div className="entry-head">
        <p>{entry.pen_name}</p>
      </div>
      <div className="entry-title">
        <p>{entry.title}</p>
      </div>
      <div className="entry-foot">
        <span>
          {new Date(entry.posted_at).toLocaleString("ja-JP", {
            year: "numeric",
            month: "numeric",
            day: "numeric",
            hour: "numeric",
            minute: "numeric",
          })}
        </span>
        <span>
          <button onClick={() => handleLike()}>💕 {entry.likes}</button>
        </span>
      </div>
    </div>
  );
}
