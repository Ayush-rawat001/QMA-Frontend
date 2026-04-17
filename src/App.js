import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import AuthPage from "./components/AuthPage";
import Dashboard from "./components/Dashboard";
import Toast from "./components/Toast";
import "./styles/styles.css";
const API_BASE = "https://qma-backend-io7l.onrender.com/api";

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("qm_token"));

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  useEffect(() => {
    if (token) {
      setUser(localStorage.getItem("qm_username") || "User");
    }
  }, [token]);

  const showToast = (msg, type = "success") => {
    setToast({ show: true, message: msg, type });
  };

  const login = (res) => {
    localStorage.setItem("qm_token", res.token);
    localStorage.setItem("qm_username", res.username);

    setToken(res.token);
    setUser(res.username);
    showToast("Signed in!", "success");
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    setToken(null);
    showToast("Signed out.", "success");
  };

  return (
    <div id="app">
      {/* ORBS (same as HTML) */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>

      <Navbar user={user} logout={logout} />

      {!user ? (
        <AuthPage login={login} API_BASE={API_BASE} showToast={showToast} />
      ) : (
        <Dashboard token={token} API_BASE={API_BASE} showToast={showToast} />
      )}

      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </div>
  );
}

export default App;