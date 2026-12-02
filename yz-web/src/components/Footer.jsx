import logo from "../assets/Y&Z_LogoOnly.png";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaFacebook } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

function Footer() {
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
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <img  className ="icon_logo" src={logo} alt="Y&Z Studios Logo" />
            Y&Z Studios
          </a>

          <p>
            Building better solutions, one business
            at a time. Quality software made accessible.
          </p>
        </div>

        <div className="footer-links">
          <h4>QUICK LINKS</h4>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        <Link to="/systems" onClick={closeMenu}>Systems</Link>
        </div>

        <div className="footer-links">
          <h4>OUR SERVICES</h4>
          <a href="#services">Business Websites</a>
          <a href="#services">Management Systems</a>
          <a href="#services">POS Systems</a>
          <a href="#services">Custom Software</a>
        </div>

        <div className="footer-links">
          <h4>GET IN TOUCH</h4>
           <a href="https://www.facebook.com/profile.php?id=61596883330130" target="_blank" rel="noreferrer">
                      <FaFacebook />
                      <span>Facebook</span>
                    </a>
            <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=yz.digistudios@gmail.com"
                target="_blank"
                rel="noreferrer"
              >
                <SiGmail />
                <span>Gmail</span>
              </a>

         
        </div>


      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Y&Z Studios. All rights reserved.</p>
        <p>Designed with purpose. Built with passion.</p>
      </div>
    </footer>
  );
}

export default Footer;
