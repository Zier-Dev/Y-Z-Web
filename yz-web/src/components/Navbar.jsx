
import { useState, useEffect } from "react";
import "./style/Navbar.css";
import logo from "../assets/Y&Z_LogoOnly.png";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      requestAnimationFrame(() => {
        document.getElementById(location.hash.slice(1))?.scrollIntoView({
          behavior: "smooth",
        });
      });
    }
  }, [location]);

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo" onClick={closeMenu}>
        <img className="icon_logo" src={logo} alt="Y&Z Studios Logo" />
        <span>YZ Software</span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link to="/#home" onClick={closeMenu}>Home</Link>
        <Link to="/#services" onClick={closeMenu}>Services</Link>
        <Link to="/#about" onClick={closeMenu}>About</Link>
        <Link to="/#contact" onClick={closeMenu}>Contact</Link>
      {/* <Link to="/systems" onClick={closeMenu}>Systems</Link> */}
        <Link to="/pricing" onClick={closeMenu}>Pricing</Link>
      </div>
    </nav>
  );
}

export default Navbar;
