import React, { useState } from "react";
import API from "../utils/api";
import { useNavigate } from "react-router-dom";

function Login({ setToken, setRole }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#F8D7E3",
    },
    card: {
      backgroundColor: "#FFF8FC",
      padding: "30px",
      borderRadius: "20px",
      width: "340px",
      boxShadow: "0px 4px 20px rgba(0,0,0,0.08)",
      textAlign: "center",
    },
    input: {
      width: "100%",
      padding: "12px",
      marginBottom: "10px",
      borderRadius: "10px",
      border: "1px solid #E3D7F8",
      outline: "none",
      fontSize: "15px",
    },
    button: {
      width: "100%",
      padding: "12px",
      backgroundColor: "#7B4DAA",
      color: "#fff",
      fontWeight: "600",
      borderRadius: "10px",
      cursor: "pointer",
      border: "none",
      fontSize: "16px",
    },
    error: { color: "red", marginBottom: "10px", fontSize: "14px" },
  };

  const handleLogin = async () => {
    setError("");
    if (!username.trim() || !password) {
      setError("Username and password are required.");
      return;
    }

    setLoading(true);
    try {
      const res = await API.post("/auth/login", { username: username.trim(), password });
      const token = res?.data?.token;
      const role = res?.data?.role || "user";
      if (!token) throw new Error("Invalid server response");

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      setToken(token);
      setRole(role);

      // navigate to home/dashboard
      nav("/", { replace: true });
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Login failed. Check credentials.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={{ color: "#7B4DAA", fontSize: "22px", marginBottom: 16 }}>Hazel Portal</h1>

        {error && <div style={styles.error}>{error}</div>}

        <input
          type="text"
          style={styles.input}
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />

        <input
          type="password"
          style={styles.input}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />

        <button style={styles.button} onClick={handleLogin} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </div>
    </div>
  );
}

export default Login;
