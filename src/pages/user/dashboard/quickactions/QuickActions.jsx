import "./QuickActions.css";

import {
  FaRoute,
  FaShieldAlt,
  FaRobot,
  FaFileAlt,
  FaMapMarkedAlt,
  FaPhoneAlt
} from "react-icons/fa";

function QuickActions() {
  return (
    <div className="quick-actions">

      <h2>Quick Actions</h2>

      <div className="action-grid">

        <div className="action-card">
          <FaRoute className="action-icon" />
          <h3>Safe Route</h3>
          <p>Find the safest route.</p>
        </div>

        <div className="action-card">
          <FaShieldAlt className="action-icon" />
          <h3>Safe Zones</h3>
          <p>Nearby secure locations.</p>
        </div>

        <div className="action-card">
          <FaRobot className="action-icon" />
          <h3>AI Safety</h3>
          <p>AI-powered safety analysis.</p>
        </div>

        <div className="action-card">
          <FaMapMarkedAlt className="action-icon" />
          <h3>Live Tracking</h3>
          <p>Share your live location.</p>
        </div>

        <div className="action-card">
          <FaFileAlt className="action-icon" />
          <h3>Report</h3>
          <p>Report an incident quickly.</p>
        </div>

        <div className="action-card">
          <FaPhoneAlt className="action-icon" />
          <h3>Contacts</h3>
          <p>Manage emergency contacts.</p>
        </div>

      </div>

    </div>
  );
}

export default QuickActions;