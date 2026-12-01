import logo from "../assets/Y&Z_LogoOnly.png";

function Footer() {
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
          <a href="mailto:yourbusiness@email.com">
            Email Us ↗
          </a>
          <a href="#contact">Start a Project ↗</a>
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
