import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ added
import "../../styles/auth.css";
import { useAuth } from "../../context/AuthContext.jsx";
export default function Auth() {
  const [isRegister, setIsRegister] = useState(false);
  const navigate = useNavigate(); // ✅ added


  // ✅ added function (no changes to your UI)
const handleSubmit = (e) => {
  e.preventDefault();

  if (!isRegister) {
    // simulate login success
  

    navigate("/admin");
  } else {
    alert("Registered successfully");
    setIsRegister(false);
  }
};

  return (
    <div className="auth-container">
      <div className="auth-box">
        
        {/* LEFT PANEL */}
        <div className="left-panel">
          <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>
          <p>
            {isRegister
              ? "Register to access the system."
              : "Sign in to access your dashboard."}
          </p>

          <button
            className="secondary-button"
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">
          <h3>{isRegister ? "Register" : "Login"}</h3>

          {/* ✅ only change here */}
          <form onSubmit={handleSubmit}>
            
            {isRegister && (
              <label>
                Username
                <input type="text" placeholder="Enter username" required />
              </label>
            )}

            <label>
              Email
              <input type="email" name="email" placeholder="Enter email" required />
            </label>

            <label>
              Password
             <input type="password" name="password" placeholder="Enter password" required />
            </label>

            <button type="submit" className="primary-button">
              {isRegister ? "Register" : "Login"}
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}