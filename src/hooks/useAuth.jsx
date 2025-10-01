import React, { useEffect } from "react";
import { set } from "react-hook-form";

export default function useAuth() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(null);
  const [user, setUser] = React.useState(null);
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const temp = JSON.parse(token);
      setIsLoggedIn(true);
      setUser(temp);
    } else {
      setIsLoggedIn(false);
      setUser(null);
    }
  }, []);

  return [isLoggedIn, user, setIsLoggedIn, setUser];
}
