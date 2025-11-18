// src/App.js
import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Memories from "./pages/Memories";
import Letters from "./pages/Letters";
import Chat from "./pages/Chat";
import Countdowns from "./pages/Countdowns";
import AdminPanel from "./pages/AdminPanel";
import Chapters from "./pages/Chapters";
import ViewChapter from "./pages/ViewChapter";
import AddChapter from "./pages/AddChapter";

import Nav from "./components/Nav";
import Toast from "./components/Toast";

function ProtectedRoute({ token, children }) {
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

function AdminRoute({ token, role, children }) {
  if (!token) return <Navigate to="/login" replace />;
  if (role !== "admin") {
    return (
      <div
        style={{
          padding: 24,
          background: "#FFF8FC",
          borderRadius: 12,
          margin: 20,
        }}
      >
        Admin only.
      </div>
    );
  }
  return children;
}

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));
  const [toast, setToast] = useState(null);

  const showToast = (text, type = "info") => setToast({ text, type });

  useEffect(() => {
    const syncStorage = () => {
      setToken(localStorage.getItem("token"));
      setRole(localStorage.getItem("role"));
    };

    syncStorage();

    window.addEventListener("storage", syncStorage);
    return () => window.removeEventListener("storage", syncStorage);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setToken(null);
    setRole(null);
  };

  return (
    <Router>
      <div style={{ padding: 20, background: "#F8D7E3", minHeight: "100vh" }}>
        
        {token && <Nav role={role} onLogout={logout} />}

        {/* Toast FIXED (must be here, NOT inside Routes) */}
        {toast && (
          <Toast
            text={toast.text}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}

        <Routes>
          {/* LOGIN */}
          <Route
            path="/login"
            element={
              token ? (
                <Navigate to="/" replace />
              ) : (
                <Login
                  setToken={(t) => {
                    setToken(t);
                    setRole(localStorage.getItem("role"));
                  }}
                  setRole={(r) => setRole(r)}
                />
              )
            }
          />

          {/* HOME */}
          <Route
            path="/"
            element={
              <ProtectedRoute token={token}>
                <Dashboard role={role} />
              </ProtectedRoute>
            }
          />

          {/* USER ROUTES */}
          <Route
            path="/memories"
            element={
              <ProtectedRoute token={token}>
                <Memories />
              </ProtectedRoute>
            }
          />

          <Route
            path="/letters"
            element={
              <ProtectedRoute token={token}>
                <Letters />
              </ProtectedRoute>
            }
          />

          <Route
            path="/chat"
            element={
              <ProtectedRoute token={token}>
                <Chat />
              </ProtectedRoute>
            }
          />

          <Route
            path="/countdowns"
            element={
              <ProtectedRoute token={token}>
                <Countdowns />
              </ProtectedRoute>
            }
          />

          <Route
            path="/chapters"
            element={
              <ProtectedRoute token={token}>
                <Chapters />
              </ProtectedRoute>
            }
          />

          <Route
            path="/chapter/:id"
            element={
              <ProtectedRoute token={token}>
                <ViewChapter />
              </ProtectedRoute>
            }
          />

          {/* ADMIN ROUTES */}
          <Route
            path="/admin"
            element={
              <AdminRoute token={token} role={role}>
                <AdminPanel />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/add-chapter"
            element={
              <AdminRoute token={token} role={role}>
                <AddChapter />
              </AdminRoute>
            }
          />

          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}
