
function About() {
  return (
    <section className="about section" id="about">
      <div className="about-content">
        <span className="section-label">WHO WE ARE</span>

        <h2>
          Making Technology
          <br />
          <span>Work For Everyone.</span>
        </h2>

        <p>
          We are a small software development team passionate
          about creating quality software solutions.
          We believe that every business deserves access
          to reliable and affordable technology.
        </p>

        <p>
          Our goal is to turn ideas into practical solutions
          that make everyday business operations easier.
        </p>

        <a href="#contact" className="btn-primary">
          Work With Us ↗
        </a>
      </div>

      <div className="about-values">
        <div className="value-box">
          <span>01</span>
          <h3>Quality</h3>
          <p>We focus on creating reliable and useful solutions.</p>
        </div>

        <div className="value-box">
          <span>02</span>
          <h3>Affordability</h3>
          <p>We believe good software should be accessible.</p>
        </div>

        <div className="value-box">
          <span>03</span>
          <h3>Commitment</h3>
          <p>We work to understand and meet your needs.</p>
        </div>
      </div>
    </section>
  );
}

export default About;
