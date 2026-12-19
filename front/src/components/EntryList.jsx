import { useState, useEffect } from "react";

export default function EntryList({ entries }) {
  return (
    <div>
      {entries.map((item) => (
        <Entry key={item.id} entry={item} />
      ))}
    </div>
  );
}

function Entry({ entry }) {
  return (
    <div>
      <p>{entry.title}</p>
      <p>{entry.pen_name}</p>
      <p>{new Date(entry.posted_at).toLocaleString("ja-JP")}</p>
      <p>💕({entry.likes})</p>
    </div>
  );
}
