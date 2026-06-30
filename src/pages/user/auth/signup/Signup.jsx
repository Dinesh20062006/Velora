import "./Signup.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import signupImage from "../../../../assets/images/signup-banner.png";

import Input from "../../../../common/Input/Input";
import Button from "../../../../common/Button/Button";

function Signup() {
  const navigate = useNavigate();
  return (
    <div className="signup">

      <div className="signup-container">

        <img
          src={signupImage}
          alt="Signup"
          className="signup-image"
        />

        <h1>Create Account</h1>

        <p>Join Velora and stay safe everywhere</p>

        <Input
          type="text"
          placeholder="Full Name"
        />

        <Input
          type="text"
          placeholder="Phone Number"
        />

        <Input
          type="email"
          placeholder="Email Address"
        />

        <Input
          type="password"
          placeholder="Password"
        />

        <Input
          type="password"
          placeholder="Confirm Password"
        />

        <Button text="Sign Up" onClick={() => navigate("/otp")} />

        <div className="login-link">

          Already have an account?

          <Link to="/login">
            Login
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Signup;