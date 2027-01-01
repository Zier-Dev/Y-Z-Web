import { FaFacebook } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="contact-box">
        <span className="section-label">LET'S WORK TOGETHER</span>

        <h2>
          Have an Idea?
          <br />
          <span>Let's Build It.</span>
        </h2>

        <p>
          Tell us what your business needs.
          Let's discuss how we can help turn your
          ideas into working software.
        </p>

         <p>
          Free Online Consultation for your business needs
        </p>

        <div
        >
          Contact Us ↗
         
         
        </div>

       <div className="click-link">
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
    </section>
  );
}

export default Contact;
