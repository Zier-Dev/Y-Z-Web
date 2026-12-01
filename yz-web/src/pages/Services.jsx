
const services = [
  {
    number: "01",
    title: "Business Websites",
    description:
      "Professional and responsive websites that help businesses establish their online presence.",
    tag: "WEB DEVELOPMENT",
  },
  {
    number: "02",
    title: "Management Systems",
    description:
      "Custom systems that organize records, manage operations, and reduce manual work.",
    tag: "SYSTEM DEVELOPMENT",
  },
  {
    number: "03",
    title: "Point of Sale Systems",
    description:
      "Simple POS solutions for managing sales, products, inventory, and transactions.",
    tag: "BUSINESS SOLUTIONS",
  },
  {
    number: "04",
    title: "Custom Software",
    description:
      "Software tailored to your specific business requirements and everyday challenges.",
    tag: "CUSTOM DEVELOPMENT",
  },
];

function Services() {
  return (
    <section className="services section" id="services">
      <div className="section-heading">
        <span className="section-label">WHAT WE OFFER</span>
        <h2>Solutions Built Around <span>Your Needs.</span></h2>
        <p>
          From business websites to custom systems,
          we provide practical solutions for your business.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.number}>
            <div className="service-top">
              <span>{service.number}</span>
              <span className="service-arrow">↗</span>
            </div>

            <span className="service-tag">{service.tag}</span>

            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
