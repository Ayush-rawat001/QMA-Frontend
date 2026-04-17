import React, { useState } from "react";
import Calculator from "./Calculator";
import History from "./History";

export default function Dashboard({ token, API_BASE, showToast }) {
  const [currentOp, setCurrentOp] = useState("compare");
  const [refresh, setRefresh] = useState(false);

  const handleOpChange = (op) => {
    setCurrentOp(op);
  };

  return (
    <div id="dashboard-page" className="page active">

      {/* HEADER */}
      <div className="dashboard-header">
        <h1>
          Quantity <span>Calculator</span>
        </h1>
        <p>
          Compare, add, subtract and divide physical quantities with automatic
          unit conversion
        </p>
      </div>

      {/* OPERATION SELECTOR */}
      <div className="op-selector">
        <button
          className={`op-btn ${currentOp === "compare" ? "active" : ""}`}
          onClick={() => handleOpChange("compare")}
        >
          ⚖ Compare
        </button>

        <button
          className={`op-btn ${currentOp === "add" ? "active" : ""}`}
          onClick={() => handleOpChange("add")}
        >
          ＋ Add
        </button>

        <button
          className={`op-btn ${currentOp === "subtract" ? "active" : ""}`}
          onClick={() => handleOpChange("subtract")}
        >
          － Subtract
        </button>

        <button
          className={`op-btn ${currentOp === "divide" ? "active" : ""}`}
          onClick={() => handleOpChange("divide")}
        >
          ÷ Divide
        </button>
      </div>

      {/* CALCULATOR */}
      <Calculator
        token={token}
        API_BASE={API_BASE}
        operation={currentOp}
        showToast={showToast}
        onDone={() => setRefresh(!refresh)}
      />

      {/* HISTORY SECTION HEADER */}
      <div className="section-header">
        <div className="section-title">History</div>
        <button
          className="btn-refresh"
          onClick={() => setRefresh(!refresh)}
        >
          ↻ Refresh
        </button>
      </div>

      {/* HISTORY TABLE */}
      <History
        token={token}
        API_BASE={API_BASE}
        refresh={refresh}
      />

    </div>
  );
}