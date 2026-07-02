import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb)",
        color: "white",
      }}
    >
      <div className="container">

        <div
          className="d-flex flex-column justify-content-center align-items-center text-center"
          style={{ minHeight: "100vh" }}
        >
          <h1
            style={{
              fontSize: "60px",
              fontWeight: "bold",
            }}
          >
            AI Resume Builder
          </h1>

          <h4 className="mt-3 text-light">
            Create Professional ATS Friendly Resume
          </h4>

          <p
            className="mt-3"
            style={{
              maxWidth: "700px",
              fontSize: "18px",
              color: "#d1d5db",
            }}
          >
            Build beautiful and job-ready resumes using Artificial Intelligence.
            Generate, edit and download your resume in PDF format within seconds.
          </p>

          <div className="mt-4">
            <Link to="/register">
              <button
                className="btn btn-success btn-lg me-3"
              >
                Get Started
              </button>
            </Link>

            <Link to="/login">
              <button
                className="btn btn-outline-light btn-lg"
              >
                Login
              </button>
            </Link>
          </div>

          <div className="row mt-5 w-100">

            <div className="col-md-4">
              <div className="card p-4 shadow">
                <h3>⚡ AI Powered</h3>
                <p className="text-dark">
                  Generate resume content with AI assistance.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-4 shadow">
                <h3>📄 ATS Friendly</h3>
                <p className="text-dark">
                  Templates optimized for modern recruiters.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-4 shadow">
                <h3>⬇ PDF Export</h3>
                <p className="text-dark">
                  Download your resume instantly in PDF format.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Home;