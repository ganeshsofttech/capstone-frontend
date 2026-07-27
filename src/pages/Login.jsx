import { useState } from "react";
import "../css/Login.css";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/api/auth/login", {
        email,
        password,
      });

      console.log(response.data);
      // Get token from API response
      const token = response.data.token;

      // Store token in localStorage
      localStorage.setItem("token", token);

      // Store user details (optional)
      localStorage.setItem("user", JSON.stringify(response.data.user));
      // alert("✅ Login successful.");
      // toast.success("Login successful!");
      Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: "Welcome back!",
        confirmButtonColor: "#198754",
      });
      window.dispatchEvent(new Event("storage"));
      navigate("/home");
    } catch (error) {
      console.log(error);
      // toast.error(error.response?.data?.message || "Invalid credentials");
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: error.response?.data?.message || "Invalid credentials",
        confirmButtonColor: "#dc3545",
      });
      // alert(error.response?.data?.message || "Invalid credentials");
    }
  };
  // const logout = () => {
  //   localStorage.removeItem("token");

  //   localStorage.removeItem("user");

  //   window.location.href = "/login";
  // };
  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p className="subtitle">Login to your account</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit">Login</button>
        </form>

        <p className="register-text">
          Don't have an account?{" "}
          <span
            onClick={() => {
              navigate("/register");
            }}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
