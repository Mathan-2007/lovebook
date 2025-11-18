import React from "react";
import { Link } from "react-router-dom";

export default function Nav({ role, onLogout }) {
  const styles = {
    nav: {
      display: "flex",
      gap: 16,
      alignItems: "center",
      padding: "14px 22px",
      background: "#FFF8FC",
      borderRadius: 12,
      boxShadow: "0 3px 12px rgba(0,0,0,0.08)",
    },
    link: {
      padding: "8px 12px",
      borderRadius: 8,
      color: "#7B4DAA",
      fontWeight: 600,
      textDecoration: "none",
    },
    spacer: { flex: 1 },
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <div style={styles.nav}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/memories" style={styles.link}>Memories</Link>
        <Link to="/letters" style={styles.link}>Letters</Link>
        <Link to="/chat" style={styles.link}>Chat</Link>
        <Link to="/countdowns" style={styles.link}>Countdowns</Link>
        <Link to="/chapters" style={styles.link}>Chapters</Link>

        {role === "admin" && (
          <>
            <Link to="/admin/add-chapter" style={styles.link}>Add Chapter</Link>
            <Link to="/admin" style={styles.link}>Admin Panel</Link>
          </>
        )}

        <div style={styles.spacer} />

        <div style={{ fontWeight: 700, color: "#7B4DAA" }}>
          {role === "admin" ? "Admin" : "Hazel"}
        </div>

        <button
          onClick={onLogout}
          style={{
            marginLeft: 16,
            padding: "8px 12px",
            borderRadius: 8,
            border: "none",
            background: "#F1EAF8",
            color: "#7B4DAA",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
