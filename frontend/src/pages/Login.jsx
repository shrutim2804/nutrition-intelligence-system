import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("user_id", data.user_id);
        localStorage.setItem("user_name", data.name);
        localStorage.setItem("user_email", data.email);

        // Notify Navbar that user has logged in
        window.dispatchEvent(new Event("authChanged"));

        setMessage("Login successful! Redirecting...");

        setTimeout(() => {
          navigate("/");
        }, 500);
      } else {
        setMessage(data.detail || "Login failed");
      }
    } catch (error) {
      setMessage("Unable to connect to server");
      console.error(error);
    }
  };

  return (
    <div className="page-container">
      <div className="form-card login-card">
        <div className="form-header">
          <span className="form-icon">🔐</span>

          <div>
            <h2>Welcome Back</h2>
            <p>
              Login to continue your personalized nutrition journey.
            </p>
          </div>
        </div>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="input-group full-width">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Login
          </button>
        </form>

        {message && (
          <p className="form-message">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default Login;