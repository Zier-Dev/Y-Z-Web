
import logo from "../assets/Y&Z_LogoOnly.png";
import { Link } from "react-router-dom";
import { FaFacebook } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">

        {/* BRAND */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img
              className="icon_logo"
              src={logo}
              alt="Y&Z Studios Logo"
            />
            <span>YZ Software</span>
          </Link>

          <p>
            Building better solutions, one business
            at a time. Quality software made accessible.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-links">
          <h4>QUICK LINKS</h4>

          <Link to="/">Home</Link>
          <Link to="/#services">Services</Link>
          <Link to="/#about">About Us</Link>
          <Link to="/#contact">Contact</Link>
         {/* <Link to="/systems">Systems</Link>*/}
          <Link to="/pricing">Pricing</Link>
        </div>

        {/* CONTACT */}
        <div className="footer-links">
          <h4>GET IN TOUCH</h4>

          <a
            href="https://www.facebook.com/profile.php?id=61596883330130"
            target="_blank"
            rel="noreferrer"
          >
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

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Y&Z Studios. All rights reserved.
        </p>

        <p>Designed with purpose. Built with passion.</p>
      </div>
    </footer>
  );
}

export default Footer;
