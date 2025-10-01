import { createContext, useState } from "react";

//alert context
const AlertContext = createContext();

export default function CustomAlertProvider({ children }) {
  const [alerts, setAlerts] = useState([]);

  // Remove alert by index
  const removeAlert = (idx) => {
    setAlerts((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <AlertContext.Provider value={{ setAlerts }}>
      {/* Toast container, position fixed top right */}
      <div
        style={{
          position: "fixed",
          top: 20,
          right: 20,
          zIndex: 1055,
          minWidth: 300,
        }}
      >
        {alerts.map((alert, idx) => (
          <div
            key={idx}
            className={`toast align-items-center show mb-2 ${
              alert.type ? `bg-${alert.type} text-white` : ""
            }`}
            role="alert"
            aria-live="assertive"
            aria-atomic="true"
            style={{ minWidth: 250 }}
          >
            <div className="d-flex">
              <div className="toast-body">{alert.message || String(alert)}</div>
              <button
                type="button"
                className="btn-close btn-close-white me-2 m-auto"
                aria-label="Close"
                onClick={() => removeAlert(idx)}
              ></button>
            </div>
          </div>
        ))}
      </div>
      {children}
    </AlertContext.Provider>
  );
}

export { AlertContext };
