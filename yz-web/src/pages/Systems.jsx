
import { useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import "../styles/Systems.css";

const systemsData = [
  {
    name: "System Name",
    category: "Management System",
    description:
      "A brief description of the system, its purpose, and the problem it solves for its users.",
    technologies: ["React", "CSS", "MySQL"],
    images: [
      "/systems/system1/image1.png",
      "/systems/system1/image2.png",
      "/systems/system1/image3.png",
    ],
    link: "",
  },
];

// Individual system card
function SystemCard({ system }) {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % system.images.length);
  };

  const prevImage = () => {
    setCurrentImage(
      (prev) => (prev - 1 + system.images.length) % system.images.length
    );
  };

  return (
    <article className="system-card">
      <div className="system-gallery">
        <img
          src={system.images[currentImage]}
          alt={`${system.name} screenshot ${currentImage + 1}`}
        />

        {system.images.length > 1 && (
          <>
            <button
              className="system-arrow system-prev"
              onClick={prevImage}
              aria-label="Previous image"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              className="system-arrow system-next"
              onClick={nextImage}
              aria-label="Next image"
            >
              <ArrowRight size={18} />
            </button>

            <div className="system-dots">
              {system.images.map((_, index) => (
                <button
                  key={index}
                  className={`system-dot ${
                    currentImage === index ? "active" : ""
                  }`}
                  onClick={() => setCurrentImage(index)}
                  aria-label={`View image ${index + 1}`}
                />
              ))}
            </div>

            <span className="system-image-count">
              {currentImage + 1} / {system.images.length}
            </span>
          </>
        )}
      </div>

      <div className="system-info">
        <span className="system-category">{system.category}</span>

        <h3>{system.name}</h3>

        <p className="system-description">{system.description}</p>

        <div className="system-tech">
          {system.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        {system.link && (
          <a
            href={system.link}
            target="_blank"
            rel="noreferrer"
            className="system-link"
          >
            View Project <ExternalLink size={16} />
          </a>
        )}
      </div>
    </article>
  );
}

function SystemCard1({ system }) {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % system.images.length);
  };

  const prevImage = () => {
    setCurrentImage(
      (prev) => (prev - 1 + system.images.length) % system.images.length
    );
  };

  return (
    <article className="system-card">
      <div className="system-gallery">
        <img
          src={system.images[currentImage]}
          alt={`${system.name} screenshot ${currentImage + 1}`}
        />

        {system.images.length > 1 && (
          <>
            <button
              className="system-arrow system-prev"
              onClick={prevImage}
              aria-label="Previous image"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              className="system-arrow system-next"
              onClick={nextImage}
              aria-label="Next image"
            >
              <ArrowRight size={18} />
            </button>

            <div className="system-dots">
              {system.images.map((_, index) => (
                <button
                  key={index}
                  className={`system-dot ${
                    currentImage === index ? "active" : ""
                  }`}
                  onClick={() => setCurrentImage(index)}
                  aria-label={`View image ${index + 1}`}
                />
              ))}
            </div>

            <span className="system-image-count">
              {currentImage + 1} / {system.images.length}
            </span>
          </>
        )}
      </div>

      <div className="system-info">
        <span className="system-category">{system.category}</span>

        <h3>{system.name}</h3>

        <p className="system-description">{system.description}</p>

        <div className="system-tech">
          {system.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        {system.link && (
          <a
            href={system.link}
            target="_blank"
            rel="noreferrer"
            className="system-link"
          >
            View Project <ExternalLink size={16} />
          </a>
        )}
      </div>
    </article>
  );
}

// Main systems section
function Systems() {
  return (
    <section className="systems-section" id="systems">
      <div className="systems-container">
        <div className="systems-header">
          <span className="section-label">OUR WORK</span>

          <h2>
            Systems We've <span>Developed.</span>
          </h2>

          <p>
            A look at the systems we've built by Y&Z Studios, the ideas behind them,
            and the solutions they provide.
          </p>
        </div>

        <div className="systems-grid">
          {systemsData.map((system) => (
            <SystemCard key={system.name} system={system} />
          ))}
        </div>

        <div className="systems-grid">
          {systemsData.map((system) => (
            <SystemCard1 key={system.name} system={system} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Systems;
