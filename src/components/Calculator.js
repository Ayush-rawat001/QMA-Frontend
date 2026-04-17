import React, { useState } from "react";

const UNITS = {
  Length: ["Inch", "Feet", "Yard", "Centimeter"],
  Weight: ["Gram", "Kilogram", "Tonne"],
  Volume: ["Milliliter", "Liter", "Gallon"],
  Temperature: ["Celsius", "Fahrenheit", "Kelvin"],
};

export default function Calculator({
  token,
  API_BASE,
  operation,
  showToast,
  onDone,
}) {
  const [q1, setQ1] = useState({ category: "", unit: "", value: "" });
  const [q2, setQ2] = useState({ category: "", unit: "", value: "" });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const updateUnits = (category, setter) => {
    setter((prev) => ({ ...prev, category, unit: "" }));
  };

  const doCalculate = async () => {
    setResult(null);
    if (!q1.category || !q1.unit || !q1.value) {
      return showToast("Please fill Quantity 1 fields", "error");
    }

    if (!q2.category || !q2.unit || !q2.value) {
      return showToast("Please fill Quantity 2 fields", "error");
    }

    setLoading(true);

    try {
      const res = await fetch(
        API_BASE + `/QuantityMeasurementAPI/${operation}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            quantityOne: {
              ...q1,
              value: parseFloat(q1.value),
            },
            quantityTwo: {
              ...q2,
              value: parseFloat(q2.value),
            },
          }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setResult(data);
      showToast("Done!", "success");
      setResult(data);
      showToast("Done!", "success");

// delay history refresh slightly
setTimeout(() => {
  onDone();
}, 300);

    } catch (e) {
      showToast(e.message || "Calculation failed", "error");
    } finally {
      setLoading(false);
    }
  };
const renderResult = () => {
  if (result === null) return null;

  if (typeof result === "boolean") {
    return (
      <div
        className={`result-box ${result ? "success-result" : "error-result"}`}
        style={{ display: "block" }}
      >
        <div className="result-label">Result</div>
        <div className={`result-value ${!result ? "is-false" : ""}`}>
          {result ? "✓ Equal" : "✗ Not Equal"}
        </div>
        <div className="result-meta">
          {result
            ? "The two quantities are equal."
            : "The two quantities are not equal."}
        </div>
      </div>
    );
  }

  if (result && result.value !== undefined) {
    return (
      <div className="result-box success-result" style={{ display: "block" }}>
        <div className="result-label">Result</div>
        <div className="result-value">
          {parseFloat(result.value).toFixed(4)} {result.unit}
        </div>
        <div className="result-meta">
          Category: {result.category}
        </div>
      </div>
    );
  }

  return null;
};

  return (
    <>
      <div className="calc-grid">

        {/* Quantity 1 */}
        <div className="calc-panel">
          <div className="calc-panel-label">Quantity 1</div>

          <div className="select-wrapper">
            <select
              value={q1.category}
              onChange={(e) => updateUnits(e.target.value, setQ1)}
            >
              <option value="">— Select category —</option>
              {Object.keys(UNITS).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="select-wrapper">
            <select
              value={q1.unit}
              onChange={(e) =>
                setQ1({ ...q1, unit: e.target.value })
              }
            >
              <option value="">— Select unit —</option>
              {(UNITS[q1.category] || []).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </div>

          <input
            className="value-input"
            placeholder="Enter value"
            value={q1.value}
            onChange={(e) =>
              setQ1({ ...q1, value: e.target.value })
            }
          />
        </div>

        {/* Quantity 2 */}
        <div className="calc-panel">
          <div className="calc-panel-label">Quantity 2</div>

          <div className="select-wrapper">
            <select
              value={q2.category}
              onChange={(e) => updateUnits(e.target.value, setQ2)}
            >
              <option value="">— Select category —</option>
              {Object.keys(UNITS).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="select-wrapper">
            <select
              value={q2.unit}
              onChange={(e) =>
                setQ2({ ...q2, unit: e.target.value })
              }
            >
              <option value="">— Select unit —</option>
              {(UNITS[q2.category] || []).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </div>

          <input
            className="value-input"
            placeholder="Enter value"
            value={q2.value}
            onChange={(e) =>
              setQ2({ ...q2, value: e.target.value })
            }
          />
        </div>
      </div>

      {/* BUTTON */}
      <button
        className="btn-calculate"
        onClick={doCalculate}
        disabled={loading}
      >
        {loading ? (
          <>
            <span className="spinner light"></span> Calculating…
          </>
        ) : (
          "Calculate"
        )}
      </button>

      {/* RESULT */}
      {renderResult()}
    </>
  );
}