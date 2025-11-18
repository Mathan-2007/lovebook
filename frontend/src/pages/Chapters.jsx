import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Chapters } from "../utils/api";

export default function ChaptersPage() {
  const [chapters, setChapters] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await Chapters.list();
        setChapters(res.data || []);
      } catch {
        setChapters([]);
      }
    })();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ color: "#7B4DAA" }}>LoveBook Chapters</h2>

      {chapters.length === 0 ? (
        <p>No chapters yet.</p>
      ) : (
        <ul>
          {chapters.map((ch) => (
            <li key={ch.id} style={{ margin: "10px 0" }}>
              <Link
                to={`/chapter/${ch.id}`}
                style={{ color: "#7B4DAA", textDecoration: "none" }}
              >
                {ch.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
