import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", form);

      if (res.data.success) {
        alert("Registration successful");
        navigate("/login");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb)",
      }}
    >
      <div className="card shadow-lg p-5" style={{ width: "450px", borderRadius: "20px" }}>
        <h1 className="text-center mb-2">AI Resume Builder</h1>
        <p className="text-center text-secondary mb-4">Create your free account</p>

        <input name="name" onChange={handleChange} className="form-control mb-3" placeholder="Full Name" />
        <input name="email" onChange={handleChange} className="form-control mb-3" type="email" placeholder="Email Address" />
        <input name="password" onChange={handleChange} className="form-control mb-3" type="password" placeholder="Password" />

        <button onClick={handleRegister} className="btn btn-success w-100">
          Create Account
        </button>

        <p className="text-center mt-3">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;