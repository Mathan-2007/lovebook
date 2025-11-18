import React, { useEffect, useState } from "react";
import API from "../utils/api";

export default function Letters() {
  const [letters, setLetters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setError("");
      try {
        const res = await API.get("/letters");
        if (cancelled) return;
        setLetters(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        const stored = JSON.parse(localStorage.getItem("letters") || "[]");
        setLetters(stored);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <div style={{ padding: 24 }}>Loading letters...</div>;
  if (error) return <div style={{ padding: 24, color: "red" }}>{error}</div>;

  return (
    <div style={{ padding: 24, background: "#F8D7E3", minHeight: "80vh", borderRadius: 12 }}>
      <h2 style={{ color: "#7B4DAA" }}>Secret Letters</h2>
      <div style={{ marginTop: 12 }}>
        {letters.length === 0 && <div style={{ background: "#FFF8FC", padding: 18, borderRadius: 12 }}>No letters yet — ask admin to add one 💌</div>}
        {letters.map((l) => (
          <div key={l.id} style={{ background: "#FFF8FC", padding: 16, marginTop: 12, borderRadius: 12, boxShadow: "0 6px 18px rgba(0,0,0,0.04)" }}>
            <div style={{ fontWeight: 700, color: "#7B4DAA" }}>{l.title || "A letter for you"}</div>
            <div style={{ marginTop: 8, whiteSpace: "pre-wrap" }}>{l.body}</div>
            <div style={{ fontSize: 12, color: "#999", marginTop: 8 }}>{new Date(l.date || l._created || Date.now()).toLocaleDateString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
