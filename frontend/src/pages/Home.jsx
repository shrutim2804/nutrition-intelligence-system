import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-container">

      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">
            AI-Powered Nutrition Platform
          </span>

          <h1>
            Your Personal Nutrition
            <span> Intelligence System</span>
          </h1>

          <p>
            Track your health profile and daily food intake
            in one simple and organized platform.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Get Started
            </Link>

            <Link to="/login" className="secondary-btn">
              Login
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="nutrition-card">
            <div className="card-icon">🥗</div>
            <h3>Healthy Choices</h3>
            <p>Build better habits by tracking your daily nutrition.</p>
          </div>

          <div className="floating-card card-one">
            🍎 Food Tracking
          </div>

          <div className="floating-card card-two">
            ❤️ Health Profile
          </div>
        </div>
      </section>

      <section className="features-section">

        <div className="section-heading">
          <span>FEATURES</span>
          <h2>Everything in One Place</h2>
          <p>
            Manage your basic health information and daily food entries
            through a simple interface.
          </p>
        </div>

        <div className="features-grid">

          <div className="feature-card">
            <div className="feature-icon">👤</div>
            <h3>User Profile</h3>
            <p>
              Create your account and securely access your nutrition details.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">❤️</div>
            <h3>Health Profile</h3>
            <p>
              Store important health information such as age, weight,
              activity level and health goals.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🍽️</div>
            <h3>Food Diary</h3>
            <p>
              Track your daily meals and food consumption easily.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;