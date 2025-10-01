import React, { useState } from "react";
import { useNavigate } from "react-router";
import useAuthContext from "../hooks/useAuthContext";
import useAlertContext from "../hooks/useAlertContext";

const LoginForm = () => {
  const [formData, setFormData] = useState({
    username: "emilys",
    password: "emilyspass",
  });
  const navigate = useNavigate();
  const { login } = useAuthContext();
  const { setAlerts } = useAlertContext();
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login submitted:", formData);
    login(
      formData,
      () => {
        navigate("/");
      },
      (err) => {
        setAlerts((prev) => [...prev, { type: "danger", message: err }]);
      }
    );
    // localStorage.setItem("token", "sample_token"); // Simulate login by setting a token
    // navigate("/"); // Redirect to home page after login
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-body">
              <h3 className="card-title text-center mb-4 fs-4">Login</h3>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="username" className="form-label">
                    Username
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Login
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
