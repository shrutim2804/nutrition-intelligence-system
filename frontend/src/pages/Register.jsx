import { useState } from "react";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name,
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Registration successful! You can now login.");

        setName("");
        setEmail("");
        setPassword("");

        console.log(data);
      } else {
        setMessage(data.detail || "Registration failed");
      }
    } catch (error) {
      setMessage("Unable to connect to server");
      console.error(error);
    }
  };

  return (
    <div className="page-container">
      <div className="form-card register-card">
        
        <div className="form-header">
          <span className="form-icon">🥗</span>

          <div>
            <h2>Create Your Account</h2>
            <p>
              Start your personalized nutrition journey with NutriWise.
            </p>
          </div>
        </div>

        <form onSubmit={handleRegister}>
          <div className="input-group">
            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="input-group full-width">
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
              placeholder="Create a password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Create Account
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

export default Register;