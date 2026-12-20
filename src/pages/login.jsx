import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { API_URL } from "../config";

function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [compareValueAndType, setCompareValueAndType] = useState(true);
  //if true, it will check if the password matches both value and datatype from the database. If false, it will only check if the password matches the value from the database.

  //if dbMode is not set, default to plaintext
  function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    const form = e.target;
    const dbMode = e.nativeEvent.submitter?.value || "plaintext";

    // POST /auth with username and password
    fetch(`${API_URL}/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: form.username.value,
        password: form.pswd.value,
        dbMode: dbMode, //plaintext password or hashed password database mode
        passwordCheck: compareValueAndType, //if true, secure password check, if false, insecure password check
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data.token) {
          setError(data.error || "Sign in failed");
          return;
        }

        //localStorage save
        localStorage.setItem("token", data.token);
        localStorage.setItem("username", data.username);
        localStorage.setItem("role", data.role);

        // send role to specific home page
        if (data.role === "teacher") {
          navigate("/");
        } else {
          navigate("/studentHome");
        }
      })
      .catch(() => {
        setError("Could not reach server. Try refreshing.");
      });
  }

  function handleRegister() {
    navigate("./register");
  }
  return (
    <>
      <title>Sign In</title>
      <div className="row" style={{ height: "100px" }}>
        <div className="col-sm-12 p-3 bg-secondary text-white text-center fs-1">
          Course Manager
        </div>
      </div>

      <div className="container p-5 my-5 bg-warning text-dark">
        <div className="container mt-3">
          <h2>Sign In</h2>
          {error && <div className="alert alert-danger">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="mb-3 mt-3">
              <label htmlFor="username">Username:</label>
              <input
                type="text"
                className="form-control"
                id="username"
                placeholder="Enter username"
                name="username"
                autoComplete="username"
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="pwd">Password:</label>
              <input
                type="password"
                className="form-control"
                id="pwd"
                placeholder="Enter password"
                name="pswd"
                autoComplete="current-password"
                required
              />
            </div>
            <button
              type="submit"
              name="dbMode"
              value="plaintext"
              className="btn btn-outline-dark"
            >
              Login (plaintext DB)
            </button>
            <button
              type="submit"
              name="dbMode"
              value="hashed"
              className="btn btn-outline-dark"
            >
              Login (hashed DB)
            </button>
            <div className="form-check form-switch">
              <input
                className="form-check-input"
                type="checkbox"
                role="switch"
                id="queryModeSwitch"
                checked={compareValueAndType}
                onChange={(e) => setCompareValueAndType(e.target.checked)}
              />
              <label
                className="form-check-label fw-bold"
                htmlFor="queryModeSwitch"
              >
                Query Handling:{" "}
                {compareValueAndType
                  ? "Compare Values and Types (Safe)"
                  : "Compare Values only (Raw / Straight Insert (NoSQL Injection Vulnerable))"}
              </label>
            </div>
          </form>
          <p>
            Not registered? <Link to="/register">Register Here</Link>
          </p>
        </div>
      </div>
      <div className="row" style={{ height: "100px" }}>
        <div className="col-sm-12 p-3 bg-secondary text-warning text-center fs-6">
          Copyright
        </div>
      </div>
    </>
  );
}
export default Login;
