import "./ForgotPassword.css";
import { useNavigate } from "react-router-dom";

import forgotImage from "../../../../assets/images/forgot-password.png";

import Input from "../../../../common/Input/Input";
import Button from "../../../../common/Button/Button";

function ForgotPassword() {

  const navigate = useNavigate();

  return (

    <div className="forgot">

      <div className="forgot-container">

        <img
          src={forgotImage}
          alt="Forgot Password"
          className="forgot-image"
        />

        <h1>Forgot Password?</h1>

        <p>
          Enter your registered mobile number.
          We'll send you an OTP to reset your password.
        </p>

        <Input
          type="text"
          placeholder="Mobile Number"
        />

        <Button
          text="Send OTP"
          onClick={() => navigate("/otp")}
        />

      </div>

    </div>

  );

}

export default ForgotPassword;