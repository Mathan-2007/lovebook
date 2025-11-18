import React, { useState } from "react";
import API from "../utils/api";
import { useNavigate } from "react-router-dom";

export default function AddChapter() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const nav = useNavigate();

  const submit = async () => {
    setMsg(null);

    if (!title.trim() || !content.trim()) {
      setMsg({ ok: false, text: "Please fill both title and content." });
      return;
    }

    setLoading(true);
    try {
      const res = await API.post("/chapters", {
        title: title.trim(),
        content: content.trim(),
      });

      setMsg({ ok: true, text: "Chapter created successfully!" });
      setTitle("");
      setContent("");

      setTimeout(() => nav("/chapters"), 800);
    } catch (err) {

      const msg =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err.message ||
        "Failed to create chapter.";

      setMsg({ ok: false, text: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: 850,
        margin: "20px auto",
        background: "#FFF8FC",
        padding: 20,
        borderRadius: 14,
        boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
      }}
    >
      <h2 style={{ color: "#7B4DAA", marginBottom: 18 }}>Add Chapter</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Chapter Title"
        style={{
          width: "100%",
          padding: 12,
          borderRadius: 10,
          border: "1px solid #E3D7F8",
          fontSize: 16,
        }}
      />

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write chapter content here..."
        style={{
          marginTop: 12,
          width: "100%",
          minHeight: 220,
          borderRadius: 10,
          border: "1px solid #E3D7F8",
          padding: 12,
          fontSize: 16,
          resize: "vertical",
        }}
      />

      <button
        onClick={submit}
        disabled={loading}
        style={{
          marginTop: 14,
          background: "#7B4DAA",
          padding: "10px 18px",
          borderRadius: 10,
          color: "#fff",
          border: "none",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        {loading ? "Saving..." : "Create Chapter"}
      </button>

      {msg && (
        <div
          style={{
            marginTop: 12,
            background: msg.ok ? "#E8F9EE" : "#FDECEF",
            color: msg.ok ? "#1B7A1E" : "#A0121A",
            padding: 12,
            borderRadius: 10,
          }}
        >
          {msg.text}
        </div>
      )}
    </div>
  );
}
