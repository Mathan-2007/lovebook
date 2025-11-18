import React, { useEffect, useState } from "react";
import API from "../utils/api";

export default function Countdowns() {
  const [list, setList] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Load from server, fallback to local
  useEffect(() => {
    (async () => {
      try {
        const res = await API.get("/countdowns");
        setList(res.data || []);
      } catch {
        const local = JSON.parse(localStorage.getItem("countdowns") || "[]");
        setList(local);
      }
    })();
  }, []);

  const add = async () => {
    setError("");
    if (!title.trim() || !date)
      return setError("Enter both event title and date.");

    const obj = { id: Date.now(), title: title.trim(), date };

    setLoading(true);
    try {
      await API.post("/countdowns", obj);
      const res = await API.get("/countdowns");
      setList(res.data || []);
    } catch {
      const arr = JSON.parse(localStorage.getItem("countdowns") || "[]");
      arr.push(obj);
      localStorage.setItem("countdowns", JSON.stringify(arr));
      setList(arr);
    } finally {
      setTitle("");
      setDate("");
      setLoading(false);
    }
  };

  const remove = async (id) => {
    try {
      await API.delete(`/countdowns/${id}`);
      const res = await API.get("/countdowns");
      setList(res.data || []);
    } catch {
      const arr = JSON.parse(localStorage.getItem("countdowns") || "[]")
        .filter((x) => x.id !== id);
      localStorage.setItem("countdowns", JSON.stringify(arr));
      setList(arr);
    }
  };

  return (
    <div style={{ padding: 24, background: "#F8D7E3", minHeight: "80vh", borderRadius: 12 }}>
      <h2 style={{ color: "#7B4DAA" }}>Countdowns</h2>

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <input
          value={title}
          placeholder="Event title"
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: 8, borderRadius: 8 }}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{ padding: 8, borderRadius: 8 }}
        />

        <button
          onClick={add}
          disabled={loading}
          style={{ padding: "8px 12px", borderRadius: 8 }}
        >
          {loading ? "Adding..." : "Add"}
        </button>
      </div>

      {error && <div style={{ marginTop: 10, color: "red" }}>{error}</div>}

      <div style={{ marginTop: 18 }}>
        {list.length === 0 && (
          <div style={{ background: "#FFF8FC", padding: 14, borderRadius: 10 }}>
            No countdowns yet.
          </div>
        )}

        {list.map((c) => {
          const days = Math.ceil((new Date(c.date) - new Date()) / (1000 * 60 * 60 * 24));
          return (
            <div
              key={c.id}
              style={{
                background: "#FFF8FC",
                padding: 12,
                marginTop: 12,
                borderRadius: 10,
                display: "flex",
                justifyContent: "space-between"
              }}
            >
              <div>
                <div style={{ fontWeight: 700 }}>{c.title}</div>
                <div style={{ fontSize: 12 }}>
                  {new Date(c.date).toLocaleDateString()}
                </div>
              </div>

              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 700 }}>{days} days</div>
                <button
                  onClick={() => remove(c.id)}
                  style={{ marginTop: 8, padding: "6px 8px", borderRadius: 8 }}
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
