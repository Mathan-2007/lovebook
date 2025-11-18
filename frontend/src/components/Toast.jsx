import { useEffect } from "react";

export default function Toast({ text, type = "info", onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{
      position: "fixed",
      bottom: 20,
      right: 20,
      padding: "12px 20px",
      background: type === "error" ? "#FFCDD2" : "#D7F9D7",
      color: type === "error" ? "#B71C1C" : "#1B5E20",
      borderRadius: 10,
      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      fontWeight: 600,
      zIndex: 9999
    }}>
      {text}
    </div>
  );
}
