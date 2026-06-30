import Navbar from "../common/Navbar/Navbar";
import Sidebar from "../common/Sidebar/Sidebar";
import Footer from "../common/Footer/Footer";
import "./UserLayout.css";

function UserLayout({ children }) {
  return (
    <div className="user-layout">
      <Navbar />
      <div className="layout-body">
        <Sidebar />
        <main className="layout-content">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default UserLayout;