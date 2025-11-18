import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard({ role }) {
  const nav = useNavigate();

  const styles = {
    container: {
      padding: "40px",
      backgroundColor: "#F8D7E3",
      minHeight: "100vh",
    },
    title: {
      fontSize: "28px",
      color: "#7B4DAA",
      fontWeight: "700",
      marginBottom: "20px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
      gap: "20px",
      marginTop: "20px",
    },
    card: {
      backgroundColor: "#FFF8FC",
      borderRadius: "20px",
      padding: "20px",
      textAlign: "center",
      fontSize: "16px",
      fontWeight: "700",
      color: "#333",
      boxShadow: "0px 4px 15px rgba(0,0,0,0.06)",
      cursor: "pointer",
      transition: "transform 0.12s ease, box-shadow 0.12s ease",
      userSelect: "none",
    },
  };

  const tiles = [
    { title: "Memories", emoji: "📸", to: "/memories" },
    { title: "Letters", emoji: "💌", to: "/letters" },
    { title: "Chat", emoji: "💬", to: "/chat" },
    { title: "Countdowns", emoji: "⏳", to: "/countdowns" },
    { title: "Chapters", emoji: "📚", to: "/chapters" },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome, {role === "admin" ? "Admin" : "Hazel"} ❤️</h1>

      <div style={styles.grid}>
        {tiles.map((t) => (
          <div
            key={t.title}
            style={styles.card}
            onClick={() => nav(t.to)}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, { transform: "scale(1.03)", boxShadow: "0px 8px 25px rgba(0,0,0,0.12)" })}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, { transform: "none", boxShadow: "0px 4px 15px rgba(0,0,0,0.06)" })}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && nav(t.to)}
          >
            <div style={{ fontSize: 22 }}>{t.emoji}</div>
            <div style={{ marginTop: 10 }}>{t.title}</div>
          </div>
        ))}

        {role === "admin" && (
          <div
            style={styles.card}
            onClick={() => nav("/admin")}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, { transform: "scale(1.03)", boxShadow: "0px 8px 25px rgba(0,0,0,0.12)" })}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, { transform: "none", boxShadow: "0px 4px 15px rgba(0,0,0,0.06)" })}
            role="button"
            tabIndex={0}
          >
            <div style={{ fontSize: 22 }}>🛠️</div>
            <div style={{ marginTop: 10 }}>Admin Panel</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
