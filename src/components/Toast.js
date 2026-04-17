import React, { useEffect } from "react";

export default function Toast({ show, message, type = "success", onClose }) {
  useEffect(() => {
    if (!show) return;

    const timer = setTimeout(() => {
      onClose();
    }, 3200); // same as original

    return () => clearTimeout(timer);
  }, [show, onClose]);

  return (
    <div
      id="toast"
      className={`${show ? "show" : ""} toast-${type}`}
    >
      <div className="toast-dot"></div>
      <span id="toast-msg">{message}</span>
    </div>
  );
}