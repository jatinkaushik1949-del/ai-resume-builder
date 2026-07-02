import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );
      localStorage.setItem(
  "token",
  res.data.token
);

      alert("Login Successful");

      navigate("/dashboard");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Login Failed"
      );
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb)",
      }}
    >
      <div
        className="card shadow-lg p-5"
        style={{
          width: "400px",
          borderRadius: "20px",
        }}
      >
        <h1 className="text-center mb-4">
          AI Resume Builder
        </h1>

        <h4 className="text-center text-secondary mb-4">
          Login
        </h4>

        <input
          name="email"
          onChange={handleChange}
          className="form-control mb-3"
          type="email"
          placeholder="Enter Email"
        />

        <input
          name="password"
          onChange={handleChange}
          className="form-control mb-3"
          type="password"
          placeholder="Enter Password"
        />

        <button
          onClick={handleLogin}
          className="btn btn-primary w-100"
        >
          Login
        </button>

        <p className="text-center mt-3">
          New User?{" "}
          <Link to="/register">
            Register Here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;