import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!user || !token) {
      navigate("/login");
    }
  }, [navigate, token, user]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        padding: "40px",
      }}
    >
      <div className="container">

        <div className="card shadow p-4 mb-4">
          <h2>
            Welcome, {user?.name}
          </h2>

          <p className="text-secondary">
            AI Resume Builder Dashboard
          </p>

          <hr />

          <div className="row">

            <div className="col-md-4">
              <div className="card p-3 shadow-sm">
                <h4>📄 Resume</h4>
                <p>Create a new AI Resume</p>

                <Link to="/builder">
                  <button className="btn btn-primary">
                    Open Builder
                  </button>
                </Link>

              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-3 shadow-sm">
                <h4>👤 Profile</h4>
                <p>{user?.email}</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-3 shadow-sm">
                <h4>🚀 Status</h4>
                <p>Ready to Build Resume</p>
              </div>
            </div>

          </div>

          <button
            className="btn btn-danger mt-4"
            onClick={() => {
              localStorage.removeItem("user");
              localStorage.removeItem("token");
              window.location.href = "/login";
            }}
          >
            Logout
          </button>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;
