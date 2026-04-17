import React, { useEffect, useState } from "react";

export default function History({ token, API_BASE, refresh }) {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    if (!token) return;

    fetch(API_BASE + "/QuantityMeasurementAPI/history", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setRows(data || []))
      .catch(() => {});
  }, [refresh, token, API_BASE]);

  const formatResult = (r) => {
    if (r.operation === "Compare") {
      return r.result === 1 ? "✓ Equal" : "✗ Not Equal";
    }
    return typeof r.result === "number"
      ? r.result.toFixed(4)
      : r.result;
  };

  return (
    <div className="history-table-wrap">
      <table className="history-table">
        <thead>
          <tr>
            <th>Operation</th>
            <th>Value 1</th>
            <th>Value 2</th>
            <th>Category</th>
            <th>Result</th>
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan="5">
                <div className="empty-history">
                  <div className="empty-icon">📋</div>
                  No calculations yet.
                </div>
              </td>
            </tr>
          ) : (
            [...rows].reverse().map((r, i) => (
              <tr key={i}>
                <td>
                  <span
                    className={`op-badge ${(r.operation || "").toLowerCase()}`}
                  >
                    {r.operation}
                  </span>
                </td>

                <td>
                  {r.value1}{" "}
                  <span style={{ color: "var(--text-muted)" }}>
                    {r.unit1 || ""}
                  </span>
                </td>

                <td>
                  {r.value2 != null ? (
                    <>
                      {r.value2}{" "}
                      <span style={{ color: "var(--text-muted)" }}>
                        {r.unit2 || ""}
                      </span>
                    </>
                  ) : (
                    "—"
                  )}
                </td>

                <td style={{ color: "var(--text-muted)" }}>
                  {r.category || ""}
                </td>

                <td
                  style={{
                    fontWeight: 600,
                    color: "var(--accent)",
                  }}
                >
                  {formatResult(r)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}