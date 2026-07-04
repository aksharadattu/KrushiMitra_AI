import "./Login.css";
import { Link } from "react-router-dom";
import { FaLeaf } from "react-icons/fa";

function Login() {
  return (
    <div className="login-page">

      {/* Left Side */}
      <div className="left-panel">

        <div className="overlay">

          <FaLeaf className="logo-icon"/>

          <h1>KrushiMitra AI</h1>

          <p>
            Empowering Farmers with Artificial Intelligence
          </p>

          <div className="features">

            <div>🌾 AI Crop Disease Detection</div>

            <div>💬 Farmer Community</div>

            <div>📈 Live Market Prices</div>

            <div>🌦 Weather Forecast</div>

            <div>👨‍🌾 Verified Agriculture Experts</div>

          </div>

        </div>

      </div>

      {/* Right Side */}

      <div className="right-panel">

        <div className="login-card">

          <h2>Welcome Back 👋</h2>

          <p>Please login to continue</p>

          <form>

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="password"
              placeholder="Password"
            />

            <button>

              Login

            </button>

          </form>

          <Link className="forgot">

            Forgot Password?

          </Link>

          <hr />

          <h3>Create Account</h3>

          <Link to="/register">

            <button className="register">

              Register

            </button>

          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;