import { createContext } from "react";
import useAuth from "../hooks/useAuth";
import axios from "axios";
import AxiosInstance from "../API/axiosInstance";

const AuthContext = createContext(null);

//provider
export default function AuthProvider({ children }) {
  const [isLoggedIn, user, setIsLoggedIn, setUser] = useAuth();
  const login = async (formData, success, error) => {
    if (!formData.username || !formData.password) {
      return error("Username and password are required");
    }
    try {
      //replace with real auth logic
      const response = await AxiosInstance.post("/auth/login", {
        username: formData.username, // "emilys",
        password: formData.password, // "emilyspass",
        expiresInMins: 30, // optional, defaults to 60
      });

      // if (formData.username === "admin" && formData.password === "admin") {
      localStorage.setItem("token", JSON.stringify(response.data));

      setIsLoggedIn(true);
      setUser(response.data);
      success("Successfully logged in");
    } catch (error) {
      error("Invalid username or password");
    }
  };
  const logout = (success) => {
    localStorage.removeItem("token");
    setUser(null);
    setIsLoggedIn(false);
    success("Successfully logged out");
  };
  return (
    <AuthContext.Provider
      value={{ isLoggedIn: !!isLoggedIn, user, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext };
