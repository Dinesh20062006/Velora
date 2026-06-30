import "./Sidebar.css";
import {FaHome,FaRoute,FaMapMarkedAlt,FaRobot,FaShieldAlt,FaFileAlt,FaPhoneAlt,FaSignOutAlt} from "react-icons/fa";
function Sidebar() {
  return (
    <aside className="sidebar">
      <div>
        <h2 className="sidebar-title">Menu</h2>
        <ul className="sidebar-menu">
          <li><FaHome />Dashboard</li>
          <li><FaRoute />Safe Route</li>
          <li><FaMapMarkedAlt />Live Tracking</li>
          <li><FaShieldAlt />Safe Zones</li>
          <li><FaRobot />AI Safety</li>
          <li><FaFileAlt />Report Incident</li>
          <li><FaPhoneAlt />Emergency Contacts</li>
        </ul>
      </div>
      <button className="logout-btn"><FaSignOutAlt />Logout</button>
    </aside>
  );
}

export default Sidebar;