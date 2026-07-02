import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (

    <nav
      className="navbar navbar-expand-lg navbar-dark"
      style={{
        background: "linear-gradient(to right,#1e3c72,#2a5298)",
        padding: "15px 30px",
      }}
    >

      <div className="container-fluid">

        <Link
          to="/builder"
          className="navbar-brand fw-bold"
          style={{
            fontSize: "28px",
            letterSpacing: "1px",
          }}
        >
          AI Resume Builder
        </Link>

        <div className="d-flex align-items-center gap-3">

          <Link
            to="/builder"
            className="btn btn-light"
          >
            Builder
          </Link>

          <Link
            to="/my-resumes"
            className="btn btn-outline-light"
          >
            My Resumes
          </Link>

          <button
            onClick={logout}
            className="btn btn-danger"
          >
            Logout
          </button>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;