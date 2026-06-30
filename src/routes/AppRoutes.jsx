import { BrowserRouter, Routes, Route } from "react-router-dom";

// Authentication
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

// Dashboard
import Dashboard from "../pages/user/dashboard/dashboard/Dashboard";

// Emergency
import SOS from "../pages/user/emergency/sos/SOS";
import EmergencyAlert from "../pages/user/emergency/emergencyalert/EmergencyAlert";

// Report
import ReportIncident from "../pages/user/report/reportincident/ReportIncident";
import UploadEvidence from "../pages/user/report/uploadevidence/UploadEvidence";
import ReportSuccess from "../pages/user/report/reportsuccess/ReportSuccess";

// Route
import SafeRoute from "../pages/user/route/saferoute/SafeRoute";
import RouteDetails from "../pages/user/route/routedetails/RouteDetails";

// Safe Zones
import SafeZones from "../pages/user/safezones/safezones/SafeZones";
import SafeZoneDetails from "../pages/user/safezones/safezonedetails/SafeZoneDetails";

// AI
import AIAssistant from "../pages/user/ai/aiassistant/AIAssistant";
import SafetyAnalysis from "../pages/user/ai/safetyanalysis/SafetyAnalysis";

function AppRoutes() {

    return (

        <BrowserRouter>

            <Routes>

                {/* Authentication */}

                <Route path="/" element={<Splash />} />

                <Route path="/onboarding1" element={<Onboarding1 />} />
                <Route path="/onboarding2" element={<Onboarding2 />} />
                <Route path="/onboarding3" element={<Onboarding3 />} />

                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/otp" element={<OTP />} />

                <Route path="/forgot-password" element={<ForgotPassword />} />

                <Route
                    path="/emergency-contact-setup"
                    element={<EmergencyContactSetup />}
                />

                <Route
                    path="/add-emergency-contact"
                    element={<AddEmergencyContact />}
                />

                {/* Dashboard */}

                <Route path="/dashboard" element={<Dashboard />} />

                {/* Emergency */}

                <Route path="/sos" element={<SOS />} />
                <Route path="/emergency-alert" element={<EmergencyAlert />} />

                {/* Report */}

                <Route path="/report" element={<ReportIncident />} />
                <Route path="/upload-evidence" element={<UploadEvidence />} />
                <Route path="/report-success" element={<ReportSuccess />} />

                {/* Safe Route */}

                <Route path="/safe-route" element={<SafeRoute />} />
                <Route path="/route-details" element={<RouteDetails />} />

                {/* Safe Zones */}

                <Route path="/safe-zones" element={<SafeZones />} />
                <Route path="/safe-zone-details" element={<SafeZoneDetails />} />

                {/* AI */}

                <Route path="/ai" element={<AIAssistant />} />
                <Route path="/ai-analysis" element={<SafetyAnalysis />} />

            </Routes>

        </BrowserRouter>

    );

}

export default AppRoutes;