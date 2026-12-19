import { useState, useEffect } from "react";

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
    <div>
      <p>{entry.title}</p>
      <p>{entry.pen_name}</p>
      <p>{new Date(entry.posted_at).toLocaleString("ja-JP")}</p>
      <>
        <button onClick={() => handleLike()}>💕</button>({entry.likes})
      </>
    </div>
  );
}
