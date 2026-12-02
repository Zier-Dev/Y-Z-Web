
import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import "../styles/Pricing.css";

const pricingData = [
  {
    title: "Business Website",
    description: "A professional website to establish your online presence.",
    price: "₱5,000",
    suffix: "starting at",
    features: [
      "Responsive website design",
      "Home, About, Services, and Contact pages",
      "Business information and images",
      "Contact links and social media integration",
      "Basic SEO setup",
    ],
  },
  {
    title: "Cafe & Restaurant Website",
    description: "Showcase your food, menu, and business online.",
    price: "₱6,000",
    suffix: "starting at",
    features: [
      "Custom restaurant website",
      "Digital menu",
      "Food and product gallery",
      "Location and contact information",
      "Mobile-friendly design",
    ],
    popular: true,
  },
  {
    title: "Laundry Website",
    description: "Make your laundry business easier to find and contact.",
    price: "₱5,000",
    suffix: "starting at",
    features: [
      "Service and pricing list",
      "Laundry information page",
      "Contact and inquiry form",
      "Business location and operating hours",
      "Responsive design",
    ],
  },
  {
    title: "Catering Website",
    description: "Present your catering packages and services professionally.",
    price: "₱6,000",
    suffix: "starting at",
    features: [
      "Catering service showcase",
      "Package and pricing section",
      "Event and food gallery",
      "Inquiry and contact form",
      "Responsive design",
    ],
  },
  {
    title: "Gym Website",
    description: "Promote your gym, facilities, and membership plans.",
    price: "₱6,000",
    suffix: "starting at",
    features: [
      "Gym information and facilities",
      "Membership packages",
      "Trainer and class information",
      "Contact and inquiry section",
      "Responsive design",
    ],
  },
  {
    title: "Custom Management System",
    description: "A system designed around your business operations.",
    price: "₱12,000",
    suffix: "starting at",
    features: [
      "Custom system dashboard",
      "Data management",
      "User-friendly interface",
      "Database integration",
      "Features based on business needs",
    ],
  },
];

const addOns = [
  {
    name: "Online Booking",
    price: "₱1,500+",
    description: "Allow customers to submit booking requests online.",
  },
  {
    name: "Admin Dashboard",
    price: "₱3,000+",
    description: "Manage business information and records in one place.",
  },
  {
    name: "POS Integration",
    price: "₱5,000+",
    description: "Add sales and transaction management features.",
  },
  {
    name: "Additional Page",
    price: "₱500+",
    description: "Add more pages to an existing website.",
  },
];

function Pricing() {
  return (
    <main className="pricing-page">
      <section className="pricing-hero">
        <span className="section-label">SIMPLE AND AFFORDABLE</span>
        <h1>
          Our <span>Pricing.</span>
        </h1>
        <p>
          Quality digital solutions at prices that work for your business.
          Choose a starting package or let us build something custom for you.
        </p>
      </section>

      <section className="pricing-section">
        <div className="pricing-grid">
          {pricingData.map((item) => (
            <article
              className={`pricing-card ${item.popular ? "popular" : ""}`}
              key={item.title}
            >
              {item.popular && (
                <span className="popular-label">POPULAR</span>
              )}

              <h2>{item.title}</h2>
              <p className="pricing-description">{item.description}</p>

              <div className="price">
                <span>{item.suffix}</span>
                <h3>{item.price}</h3>
              </div>

              <div className="pricing-divider" />

              <ul>
                {item.features.map((feature) => (
                  <li key={feature}>
                    <Check size={17} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link to="/#contact" className="pricing-button">
                Get Started <ArrowRight size={17} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="addons-section">
        <div className="addons-header">
          <span className="section-label">EXTRA FEATURES</span>
          <h2>Customize Your <span>Project.</span></h2>
          <p>
            Need something more? Add extra features to your chosen package.
          </p>
        </div>

        <div className="addons-grid">
          {addOns.map((addon) => (
            <div className="addon-card" key={addon.name}>
              <div>
                <h3>{addon.name}</h3>
                <p>{addon.description}</p>
              </div>
              <strong>{addon.price}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="pricing-cta">
        <h2>Have a Different Project in Mind?</h2>
        <p>
          Tell us what you need. We'll discuss your requirements and provide
          a price based on your project.
        </p>
        <Link to="/#contact" className="btn-primary">
          Request a Quote ↗
        </Link>
      </section>
    </main>
  );
}

export default Pricing;
