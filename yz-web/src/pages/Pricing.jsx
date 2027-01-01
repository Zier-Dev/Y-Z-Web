
import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import "../styles/Pricing.css";

const pricingData = [
  {
    title: "Landing Page Website Package",
    description: "A professional website to establish your online presence.",
    price: "₱3000",
    suffix: "starting at",
    features: [
      "Responsive website design",
      "Home, About, Services, and Contact pages",
      "Business information and images",
      "Contact links and social media integration",
    ],
  },
  {
    title: "Cafe & Restaurant Website Package",
    description: "Showcase your food, menu, and business online.",
    price: "₱18,000",
    suffix: "starting at",
    features: [
      "Phone, Tablet and Computer Friendly ordering interface",
      "Digital menu",
      "Admin Dashboard for managing orders and menu items",
      "Daily sales overview",
      "Food Management system",
      "Staff Management system",
    ],

  },
  {
    title: "Laundry Website Package",
    description: "Make your laundry business easier to find contact and manage.",
    price: "₱12,000",
    suffix: "starting at",
    features: [
      "Customer records",
      "Order status tracking",
      "Daily sales reports",
      "Admin Dashboard",
      "Laundry Tracker for customers",
      "Pending and completed orders",
    ],
  },
  
  {
    title: "Gym Website Package",
    description: "Promote your gym, facilities, and membership plans.",
    price: "₱16,000",
    suffix: "starting at",
    features: [
      "Gym management system",
      "Member registration",
      "Membership management",
      "Payment tracking",
      "Membership expiration monitoring",
      "Basic reports",
    ],
  },
    {
  title: "Tenant Management System",
  description: "Manage rental properties, tenants, payments, and maintenance in one application.",
  price: "₱12,000",
  suffix: "starting at",
  features: [
    "Tenant registration and management",
    "Rental property and space management",
    "Rent payment tracking",
    "Owner notifications",
    "Basic reports and dashboard",
  ],
},
  {
    title: "Custom Management System Package",
    description: "A system designed around your business operations.",
    price: "₱12,000+",
    suffix: "starting at",
    features: [
      "Custom system dashboard",
      "What your ideas want",
      "Data management",
      "User-friendly interface",
      "Database integration",
      "Features based on business needs",
    ],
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

 

      <section className="pricing-cta">
        <h2>Have a Different Project in Mind?</h2>
        <p>
          Tell us what you need. We'll discuss your requirements and provide
          a price based on your project.
        </p>

        <h2>Contact us Now</h2>
         <p>Free online consultation to determine what your business needs</p>
      </section>

       <div className="click-contact">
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
    </main>
  );
}

export default Pricing;
