import { useContext } from "react";
import { AuthContext } from "../context/authContext";

// Custom hook to consume AuthContext safely
export default function useAuthContext() {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
}
