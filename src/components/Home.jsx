import React, { useState } from "react";
import "../assets/style/style.css";

export default function Home() {
  const [toasts, setToasts] = useState([]);

  const showToast = (type, message) => {
    const id = Date.now();

    setToasts((prev) => [...prev, { id, type, message }]);

    setTimeout(() => {
      setToasts((prev) =>
        prev.filter((toast) => toast.id !== id)
      );
    }, 3000);
  };

  return (
    <div className="app">
      <h1>Toast Notification System</h1>

      <div className="buttons">
        <button
          className="success-btn"
          onClick={() =>
            showToast("success", "Profile Updated Successfully")
          }
        >
          Success
        </button>

        <button
          className="error-btn"
          onClick={() =>
            showToast("error", "Something Went Wrong")
          }
        >
          Error
        </button>

        <button
          className="warning-btn"
          onClick={() =>
            showToast("warning", "Password Expires Soon")
          }
        >
          Warning
        </button>
      </div>

      <div className="toast-container">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`toast ${toast.type}`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  );
}