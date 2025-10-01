import React from "react";
import { Navigate } from "react-router";
import useAuth from "../../hooks/useAuth";

export default function PrivateRoute({ children }) {
  const [isLoggedIn] = useAuth();
  if (isLoggedIn === null) {
    return <div>Loading...</div>;
  }
  return isLoggedIn ? children : <Navigate to="/login" />;
}
