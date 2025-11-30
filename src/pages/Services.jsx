import React from "react";
import "./Services.css";

// Reuse images from /src/assets (replace or add more images as you like)
import img1 from "../assets/hero.jpg";
import img2 from "../assets/about-img.jpg";
import img3 from "../assets/panel.jpg";
import img4 from "../assets/hero.jpg";
import img5 from "../assets/about-img.jpg";

const Services = () => {
  const names = [
    "Supply chain inspection",
    "Third & Second Party Inspection",
    "Expediting Services",
    "Engineering Design Examination",
    "Project Inspection",
    "International Sourcing Inspection",
    "Shutdown Inspection",
    "Witnessing Performance Test",
    "Pre-Shipment Inspection",
    "Process Qualification",
    "Personnel Qualification",
    "Certification of Materials and Welding Consumables",
    "Process Piping Inspection",
    "API Tank Inspection",
    "Owner's Engineer Deployment",
  ];

  // Provide a small set of images and reuse them for missing items
  const images = [img1, img2, img3, img4, img5];

  const cards = names.map((title, idx) => ({
    id: idx + 1,
    title,
    img: images[idx % images.length],
  }));

  return (
    <div className="services-page">
      <div className="services-banner">
        <h1>Services</h1>
      </div>

      <div className="services-body">
        <div className="services-grid">
          {cards.map((c) => (
            <article key={c.id} className="service-card" aria-label={c.title}>
              <div
                className="service-image"
                style={{ backgroundImage: `url(${c.img})` }}
                role="img"
                aria-hidden="true"
              />
              <div className="service-content">
                <div className="service-title">{c.title}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
