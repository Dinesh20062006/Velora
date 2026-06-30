import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-logo">
        <h2>Velora</h2>
        <p>Empowering Safety Through AI</p>
      </div>

      <div className="footer-links">
        <a href="#">About</a>
        <a href="#">Privacy</a>
        <a href="#">Contact</a>
        <a href="#">Help</a>
      </div>

      <div className="footer-copy">
        © 2026 Velora. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;