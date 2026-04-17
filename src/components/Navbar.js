import React from "react";

export default function Navbar({ user, logout }) {
  return (
    <nav>
      {/* LOGO */}
      <div className="logo">
        <div className="logo-icon">⚖</div>
        Quantity<span>Measure</span>
      </div>

      {/* RIGHT SIDE */}
      <div className="nav-right">
        
        {/* USER BADGE (only if logged in) */}
        {user && (
          <div id="user-badge" style={{ display: "flex" }}>
            <div className="user-avatar">
              {user.charAt(0).toUpperCase()}
            </div>
            <span id="user-name-display">{user}</span>
          </div>
        )}

        {/* LOGOUT BUTTON */}
        {user && (
          <button
            id="btn-logout"
            style={{ display: "inline-block" }}
            onClick={logout}
          >
            Sign out
          </button>
        )}

      </div>
    </nav>
  );
}