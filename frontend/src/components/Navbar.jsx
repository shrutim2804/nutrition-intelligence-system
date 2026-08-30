import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../styles/Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("user_id")
  );

  const [userName, setUserName] = useState(
    localStorage.getItem("user_name") || ""
  );

  useEffect(() => {
    const checkLoginStatus = () => {
      setIsLoggedIn(!!localStorage.getItem("user_id"));
      setUserName(localStorage.getItem("user_name") || "");
    };

    window.addEventListener("authChanged", checkLoginStatus);

    return () => {
      window.removeEventListener(
        "authChanged",
        checkLoginStatus
      );
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_name");
    localStorage.removeItem("user_email");

    window.dispatchEvent(new Event("authChanged"));

    setIsLoggedIn(false);
    setUserName("");

    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <span className="logo-icon">🥗</span>

        <div>
          <h2>NutriWise</h2>
          <p>Nutrition Intelligence System</p>
        </div>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {!isLoggedIn ? (
          <>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
          </>
        ) : (
          <>
            <span className="welcome-user">
              Welcome, {userName} 👋
            </span>

            <Link to="/health-profile">Health Profile</Link>
            <Link to="/food-diary">Food Diary</Link>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;