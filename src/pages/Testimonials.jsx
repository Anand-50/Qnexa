import React, { useState } from "react";
import "./Testimonials.css";

/**
 * Testimonials component
 * - Uses .about-banner style for the heading so it matches About/Contact/Services
 * - Simple prev/next navigation and dots
 * - Replace avatar/image urls or text with real website content
 */

const TESTIMONIALS = [
  {
    id: 1,
    title: "Unwavering Commitment",
    quote:
      "I am pleased to extend my gratitude for the exceptional project inspection services provided by DYC Global during our collaboration on the ASU North Expansion Project in Kosi, Uttar Pradesh. Under the dedicated leadership of DYC Global, their team showcased unwavering commitment, efficiency, and expertise, ensuring the timely and smooth execution of our project. Their proactive problem-solving approach, coupled with transparent communication, significantly contributed to the success of the ASU North Expansion Project.",
    name: "Mr. Karunanidhi C Mudaliar",
    role:
      "Chief Manager - Project Management, Air Liquide Global E&C Solutions India Private Limited",
    rating: 4,
  },
  {
    id: 2,
    title: "Professional & Reliable",
    quote:
      "DYC Global delivered high-quality inspection and coordination on our civil works. Their attention to detail and timely reports helped us keep the project on schedule. I recommend their services for any large-scale infrastructure program.",
    name: "Ms. Priya Shah",
    role: "Project Coordinator, Roto Infrastructure Pvt. Ltd.",
    rating: 5,
  },
  {
    id: 3,
    title: "Excellent Support",
    quote:
      "Their team demonstrated great technical competence and constant communication. The inspectors were professional, punctual, and provided practical recommendations which improved our processes significantly.",
    name: "Mr. Rahul Verma",
    role: "Construction Manager, Lakshmi Buildcon",
    rating: 5,
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = TESTIMONIALS[index];

  function prev() {
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }
  function next() {
    setIndex((i) => (i + 1) % TESTIMONIALS.length);
  }
  function goTo(i) {
    setIndex(i);
  }

  return (
    <section className="testimonials-section">
      {/* Banner that matches About/Services (use your global .about-banner if present) */}
      <div className="about-banner">
        <h1>Testimonials</h1>
      </div>

      <div className="testimonials-wrap">
        <button
          className="nav-arrow left"
          aria-label="Previous testimonial"
          onClick={prev}
        >
          ‹
        </button>

        <div className="testimonial-card">
          <h3 className="testimonial-title">{t.title}</h3>

          <p className="testimonial-quote">“{t.quote}”</p>

          <div className="testimonial-author">
            <strong>{t.name}</strong>
          </div>

          <div className="testimonial-role">{t.role}</div>

          <div className="rating">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className={`star ${i < t.rating ? "filled" : ""}`}
                aria-hidden
              >
                ★
              </span>
            ))}
          </div>

          <div className="dots">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === index ? "active" : ""}`}
                onClick={() => goTo(i)}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <button
          className="nav-arrow right"
          aria-label="Next testimonial"
          onClick={next}
        >
          ›
        </button>
      </div>
    </section>
  );
}
