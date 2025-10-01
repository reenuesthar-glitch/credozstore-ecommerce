import { useContext } from "react";
import { AlertContext } from "../context/alertContext";

// Custom hook to consume alert safely
export default function useAlertContext() {
  const context = useContext(AlertContext);
  if (context === null) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
}
