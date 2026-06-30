import { BrowserRouter, Routes, Route } from "react-router-dom";

// Auth Pages
import Splash from "../pages/user/auth/splash/Splash";
import Onboarding1 from "../pages/user/auth/onboarding/Onboarding1";
import Onboarding2 from "../pages/user/auth/onboarding/Onboarding2";
import Onboarding3 from "../pages/user/auth/onboarding/Onboarding3";
import Login from "../pages/user/auth/login/Login";
import Signup from "../pages/user/auth/signup/Signup";
import OTP from "../pages/user/auth/otp/OTP";
import ForgotPassword from "../pages/user/auth/forgotPassword/ForgotPassword";
import EmergencyContactSetup from "../pages/user/auth/emergencyContactSetup/EmergencyContactSetup";
import AddEmergencyContact from "../pages/user/auth/addEmergencyContact/AddEmergencyContact";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Splash />} />

        <Route path="/onboarding1" element={<Onboarding1 />} />
        <Route path="/onboarding2" element={<Onboarding2 />} />
        <Route path="/onboarding3" element={<Onboarding3 />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/otp" element={<OTP />} />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/emergency-contact-setup"
          element={<EmergencyContactSetup />}
        />

        <Route
          path="/add-emergency-contact"
          element={<AddEmergencyContact />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;