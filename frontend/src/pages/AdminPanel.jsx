import React, { useState } from "react";
import API from "../utils/api";

export default function AdminPanel() {
  const [letterTitle, setLetterTitle] = useState("");
  const [letterBody, setLetterBody] = useState("");

  const [countTitle, setCountTitle] = useState("");
  const [countDate, setCountDate] = useState("");

  const [photo, setPhoto] = useState(null);
  const [photoNote, setPhotoNote] = useState("");

  const [msg, setMsg] = useState(null);

  const writeMessage = (ok, text) => {
    setMsg({ ok, text });
    setTimeout(() => setMsg(null), 2000);
  };

  const addLetter = async () => {
    if (!letterBody.trim()) return writeMessage(false, "Letter body is required.");

    const obj = {
      id: Date.now(),
      title: letterTitle || "A new letter",
      body: letterBody,
      date: new Date().toISOString(),
    };

    try {
      await API.post("/letters", obj);
      writeMessage(true, "Letter uploaded to server.");
    } catch {
      const arr = JSON.parse(localStorage.getItem("letters") || "[]");
      arr.unshift(obj);
      localStorage.setItem("letters", JSON.stringify(arr));
      writeMessage(true, "Saved locally.");
    }

    setLetterBody("");
    setLetterTitle("");
  };

  const addCountdown = async () => {
    if (!countTitle.trim() || !countDate) {
      return writeMessage(false, "Fill both title and date.");
    }

    const obj = { id: Date.now(), title: countTitle, date: countDate };

    try {
      await API.post("/countdowns", obj);
      writeMessage(true, "Countdown added.");
    } catch {
      const arr = JSON.parse(localStorage.getItem("countdowns") || "[]");
      arr.push(obj);
      localStorage.setItem("countdowns", JSON.stringify(arr));
      writeMessage(true, "Saved locally.");
    }

    setCountTitle("");
    setCountDate("");
  };

  const uploadPhoto = async () => {
    if (!photo) return writeMessage(false, "Pick a photo first.");

    try {
      const fd = new FormData();
      fd.append("image", photo);
      fd.append("note", photoNote);
      await API.post("/memories", fd);
      writeMessage(true, "Photo uploaded.");
    } catch {
      const reader = new FileReader();
      reader.onload = () => {
        const arr = JSON.parse(localStorage.getItem("memories") || "[]");
        arr.unshift({
          id: Date.now(),
          img: reader.result,
          note: photoNote,
          date: new Date().toISOString(),
        });
        localStorage.setItem("memories", JSON.stringify(arr));
        writeMessage(true, "Saved locally.");
      };
      reader.readAsDataURL(photo);
    }

    setPhoto(null);
    setPhotoNote("");
  };

  return (
    <div
      style={{
        padding: 24,
        background: "#F8D7E3",
        minHeight: "80vh",
        borderRadius: 12,
      }}
    >
      <h2 style={{ color: "#7B4DAA" }}>Admin Panel</h2>

      <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
        {/* LETTER */}
        <div style={{ background: "#FFF8FC", padding: 14, borderRadius: 10 }}>
          <strong>Create Letter</strong>
          <input
            placeholder="Title"
            value={letterTitle}
            onChange={(e) => setLetterTitle(e.target.value)}
            style={{ display: "block", marginTop: 8, padding: 8, borderRadius: 8 }}
          />
          <textarea
            placeholder="Letter body"
            value={letterBody}
            onChange={(e) => setLetterBody(e.target.value)}
            style={{
              display: "block",
              marginTop: 8,
              padding: 8,
              borderRadius: 8,
              minHeight: 100,
            }}
          />
          <button
            onClick={addLetter}
            style={{
              marginTop: 8,
              padding: "8px 12px",
              background: "#7B4DAA",
              borderRadius: 8,
              color: "#fff",
              border: "none",
            }}
          >
            Save Letter
          </button>
        </div>

        {/* COUNTDOWN */}
        <div style={{ background: "#FFF8FC", padding: 14, borderRadius: 10 }}>
          <strong>Add Countdown</strong>
          <input
            placeholder="Title"
            value={countTitle}
            onChange={(e) => setCountTitle(e.target.value)}
            style={{ display: "block", marginTop: 8, padding: 8, borderRadius: 8 }}
          />
          <input
            type="date"
            value={countDate}
            onChange={(e) => setCountDate(e.target.value)}
            style={{ display: "block", marginTop: 8, padding: 8, borderRadius: 8 }}
          />
          <button
            onClick={addCountdown}
            style={{
              marginTop: 8,
              padding: "8px 12px",
              background: "#7B4DAA",
              color: "#fff",
              borderRadius: 8,
              border: "none",
            }}
          >
            Add Countdown
          </button>
        </div>

        {/* MEMORIES */}
        <div style={{ background: "#FFF8FC", padding: 14, borderRadius: 10 }}>
          <strong>Upload Photo</strong>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhoto(e.target.files?.[0] || null)}
            style={{ display: "block", marginTop: 8 }}
          />

          <input
            placeholder="Photo note"
            value={photoNote}
            onChange={(e) => setPhotoNote(e.target.value)}
            style={{ display: "block", marginTop: 10, padding: 8, borderRadius: 8 }}
          />

          <button
            onClick={uploadPhoto}
            style={{
              marginTop: 8,
              padding: "8px 12px",
              background: "#7B4DAA",
              color: "#fff",
              borderRadius: 8,
              border: "none",
            }}
          >
            Upload Photo
          </button>
        </div>
      </div>

      {msg && (
        <div
          style={{
            marginTop: 12,
            background: msg.ok ? "#E8F9EE" : "#FDECEF",
            color: msg.ok ? "#1A7A1E" : "#A0121A",
            padding: 10,
            borderRadius: 8,
          }}
        >
          {msg.text}
        </div>
      )}
    </div>
  );
}
