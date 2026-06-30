import "./Navbar.css";
import { FaSearch, FaBell, FaUserCircle } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="navbar-logo">
        <h2>Velora</h2>
      </div>

      <div className="navbar-search">
        <FaSearch className="search-icon" />
        <input type="text" placeholder="Search..." />
      </div>

      <div className="navbar-right">
        <FaBell className="nav-icon" />
        <FaUserCircle className="profile-icon" />
      </div>

    </nav>
  );
}

export default Navbar;