import "./Login.css";
import { Link } from "react-router-dom";

import loginImage from "../../../../assets/images/login-banner.png";
import { useNavigate } from "react-router-dom";
import Input from "../../../../common/Input/Input";
import Button from "../../../../common/Button/Button";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="login">

      <div className="login-container">

        <img
          src={loginImage}
          alt="Login"
          className="login-image"
        />

        <h1>Welcome Back</h1>

        <p>Sign in to continue to Velora</p>

        <Input
          type="text"
          placeholder="Phone Number"
        />

        <Input
          type="password"
          placeholder="Password"
        />

        <div className="forgot-password">
          <Link to="/forgot-password">
            Forgot Password?
          </Link>
        </div>
        <Button text="Login" onClick={() => navigate("/dashboard")} />
          
       

        <div className="signup-link">

          Don't have an account?

          <Link to="/signup">
            Sign Up
          </Link>

        </div>
        <div className="signup-link">

          Looking for Police Portal? 

          <Link >
            Click Here         
             </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;