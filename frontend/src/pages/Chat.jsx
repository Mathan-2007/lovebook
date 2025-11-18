import React, { useEffect, useRef, useState } from "react";
import API from "../utils/api";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const bottomRef = useRef();

  // Load messages
  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const res = await API.get("/messages");
        if (active) setMessages(res.data || []);
      } catch {
        const local = JSON.parse(localStorage.getItem("messages") || "[]");
        setMessages(local);
      }
    })();

    // Polling (optional)
    const poll = setInterval(async () => {
      try {
        const res = await API.get("/messages");
        setMessages(res.data || []);
      } catch {
        // ignore
      }
    }, 3000);

    return () => {
      active = false;
      clearInterval(poll);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!text.trim()) return;

    const msg = {
      id: Date.now(),
      from: "you",
      text,
      date: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, msg]);
    setText("");

    try {
      await API.post("/messages", msg);
    } catch {
      const arr = JSON.parse(localStorage.getItem("messages") || "[]");
      arr.push(msg);
      localStorage.setItem("messages", JSON.stringify(arr));
    }
  };

  return (
    <div style={{ padding: 24, background: "#F8D7E3", minHeight: "80vh", borderRadius: 12 }}>
      <h2 style={{ color: "#7B4DAA" }}>Chat</h2>

      <div
        style={{
          background: "#FFF8FC",
          padding: 12,
          height: "60vh",
          borderRadius: 12,
          overflowY: "auto",
          marginTop: 12,
        }}
      >
        {messages.map((m) => (
          <div
            key={m.id}
            style={{ marginBottom: 10, textAlign: m.from === "you" ? "right" : "left" }}
          >
            <div
              style={{
                display: "inline-block",
                background: m.from === "you" ? "#E3D7F8" : "#F1EAF8",
                padding: "8px 12px",
                borderRadius: 12,
                maxWidth: "75%",
              }}
            >
              <div>{m.text}</div>
              <div style={{ fontSize: 11, marginTop: 6 }}>
                {new Date(m.date).toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Say something sweet..."
          style={{ flex: 1, padding: 10, borderRadius: 8 }}
        />
        <button onClick={sendMessage} style={{ padding: "10px 14px", borderRadius: 8 }}>
          Send
        </button>
      </div>
    </div>
  );
}
