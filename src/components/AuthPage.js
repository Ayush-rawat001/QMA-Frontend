import React, { useState } from "react";

export default function AuthPage({ login, API_BASE, showToast }) {
  const [tab, setTab] = useState("login");

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    username: "",
    password: "",
  });

  const [loginAlert, setLoginAlert] = useState("");
  const [registerAlert, setRegisterAlert] = useState("");

  const [loading, setLoading] = useState(false);

  // 🔹 LOGIN
  const doLogin = async () => {
    setLoginAlert("");

    if (!loginData.username || !loginData.password) {
      setLoginAlert("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(API_BASE + "/Auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      login(data);
      showToast("Signed in!", "success");

    } catch (e) {
      setLoginAlert(e.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 REGISTER
  const doRegister = async () => {
    setRegisterAlert("");

    if (!registerData.username || !registerData.password) {
      setRegisterAlert("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(API_BASE + "/Auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      login(data);
      showToast("Account created!", "success");

    } catch (e) {
      setRegisterAlert(e.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="auth-page" className="page active">
      <div className="auth-card">

        {/* TABS */}
        <div className="auth-tabs">
          <button
            className={`auth-tab ${tab === "login" ? "active" : ""}`}
            onClick={() => setTab("login")}
          >
            Sign In
          </button>

          <button
            className={`auth-tab ${tab === "register" ? "active" : ""}`}
            onClick={() => setTab("register")}
          >
            Register
          </button>
        </div>

        {/* LOGIN FORM */}
        {tab === "login" && (
          <div>
            <div className="auth-title">Welcome back</div>
            <div className="auth-subtitle">
              Sign in to access the calculator
            </div>

            <div className="form-group">
              <label className="form-label">Username</label>
              <input
                className="form-input"
                placeholder="your_username"
                value={loginData.username}
                onChange={(e) =>
                  setLoginData({ ...loginData, username: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
              />
            </div>

            <button
              className="btn-primary"
              onClick={doLogin}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span> Signing in…
                </>
              ) : (
                "Sign In"
              )}
            </button>

            {loginAlert && (
              <div className="alert error">{loginAlert}</div>
            )}

            <div className="divider">or</div>
          </div>
        )}

        {/* REGISTER FORM */}
        {tab === "register" && (
          <div>
            <div className="auth-title">Create account</div>
            <div className="auth-subtitle">
              Register to start measuring
            </div>

            <div className="form-group">
              <label className="form-label">Username</label>
              <input
                className="form-input"
                placeholder="choose_username"
                value={registerData.username}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    username: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="min 8 characters"
                value={registerData.password}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    password: e.target.value,
                  })
                }
              />
            </div>

            <button
              className="btn-primary"
              onClick={doRegister}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span> Creating…
                </>
              ) : (
                "Create Account"
              )}
            </button>

            {registerAlert && (
              <div className="alert error">{registerAlert}</div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}