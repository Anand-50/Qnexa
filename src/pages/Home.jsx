// // src/Homepage.jsx
// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// // fallback images (replace with your actual asset paths as needed)
// import aboutImgDefault from "../assets/about-img.jpg";
// import panelImgDefault from "../assets/panel.jpg";
// import heroDefault from "../assets/hero.jpg";
// import c1 from "../assets/clients/reliance.png";
// import c2 from "../assets/clients/ongc.png";
// import c3 from "../assets/clients/adani.png";
// import c4 from "../assets/clients/tata.png";
// import c5 from "../assets/clients/adani.png";
// import c6 from "../assets/clients/adani.png";
// import c7 from "../assets/clients/adani.png";
// import c8 from "../assets/clients/adani.png";

// import "./Home.css";

// const Homepage = ({
//   hero = heroDefault || aboutImgDefault,
//   aboutImg = aboutImgDefault,
//   panelImg = panelImgDefault,
//   logos = []
// }) => {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const mainClients = logos.main || [c1, c2, c3, c4, c5, c6, c7, c8];      
// const extendedClients = logos.extended || [c1, c2, c3, c4, c5, c6];  



//   const slides = [
//     {
//       id: 1,
//       image: hero,
//       title: "Welcome to Qnexa Services",
//       description: "Professional engineering & inspection solutions across India"
//     },
//     {
//       id: 2,
//       image: aboutImg,
//       title: "Reliable Inspection Services",
//       description: "Quality-driven consultancy, inspection & project support"
//     },
//     {
//       id: 3,
//       image: panelImg,
//       title: "Experienced Team",
//       description: "Seasoned engineering entrepreneurs and certified inspectors"
//     }
//   ];

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % slides.length);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [slides.length]);

//   const nextSlide = () => setCurrentSlide((p) => (p + 1) % slides.length);
//   const prevSlide = () => setCurrentSlide((p) => (p - 1 + slides.length) % slides.length);
//   const goToSlide = (index) => setCurrentSlide(index);

//   return (
//     <div className="home" id="home">
//       {/* Hero Carousel Section */}
//       <section className="hero" aria-label="Hero carousel">
//         <div className="carousel">
//           <div
//             className="carousel-inner"
//             style={{ transform: `translateX(-${currentSlide * 100}%)` }}
//           >
//             {slides.map((slide) => (
//               <div key={slide.id} className="carousel-slide" role="group" aria-roledescription="slide">
//                 <img src={slide.image} alt={slide.title} />
//                 <div className="carousel-content">
//                   <h1>{slide.title}</h1>
//                   <p>{slide.description}</p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <button className="carousel-btn prev" onClick={prevSlide} aria-label="Previous slide">‹</button>
//           <button className="carousel-btn next" onClick={nextSlide} aria-label="Next slide">›</button>

//           <div className="carousel-indicators" role="tablist" aria-label="Slide indicators">
//             {slides.map((_, idx) => (
//               <button
//                 key={idx}
//                 className={`indicator ${idx === currentSlide ? "active" : ""}`}
//                 onClick={() => goToSlide(idx)}
//                 aria-label={`Go to slide ${idx + 1}`}
//               />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* About Section */}
//       <section id="about" className="about-section" aria-labelledby="about-heading">
//         <div className="container">
//           <div className="about-content">
//             <div className="about-text">
//               <div className="eyebrow">About Us</div>
//               <h2 id="about-heading" className="section-title">Qnexa Services</h2>

//               <p className="paragraph">
//                 Established in 2024, <strong>Qnexa Services</strong> is a professional engineering and inspection
//                 solutions provider led by a team of seasoned engineering entrepreneurs. With extensive expertise,
//                 we serve industries such as Oil & Gas, Petrochemical, Power, Renewable Energy, Water Treatment,
//                 Infrastructure, and Industrial Projects.
//               </p>

//               <p className="paragraph">
//                 We deliver reliable, cost-effective consultancy, project support, and quality inspection services,
//                 ensuring timely execution, cost optimization, and strict compliance with international quality and
//                 safety standards.
//               </p>

//               <p className="paragraph">
//                 Our pan-India presence enables us to provide highly skilled and qualified Quality Inspectors in
//                 Mechanical, E&I, Civil, and Electrical disciplines across multiple project sites.
//               </p>

//               <Link className="readmore-btn" to="/about">Read More</Link>
//             </div>

//             <div className="about-image" aria-hidden="true">
//               <img src={aboutImg} alt="Qnexa team / inspection" />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Vision & Objective & Core Strengths */}
//       {/* Stylish Vision / Objective / Core Strengths */}
// <section className="panel-section stylish-panel" aria-labelledby="vision-heading">
//   <div className="container">
//     <div className="panel-content stylish-grid">
//       <div className="panel-left" aria-hidden="false">
//         <div className="eyebrow">Guiding Principle</div>
//         <h2 id="vision-heading" className="section-title">Vision</h2>

//         <p className="vision-text">
//           To be recognized as one of the most trusted engineering consultants and service providers delivering
//           value-added solutions with excellence.
//         </p>

//         <div className="objective-block">
//           <div className="eyebrow">Objective</div>
//           <p className="paragraph">
//             To support businesses in achieving operational excellence by enhancing service quality, adopting effective
//             resource management strategies, and ensuring timely delivery with value addition.
//           </p>
//         </div>

//         <div className="cta-row">
//           <a href="/contact" className="cta-primary">Request Proposal</a>
//           <a href="/services" className="cta-ghost">View Services</a>
//         </div>
//       </div>

//       <div className="panel-right" aria-hidden="false">
//         <div className="strengths-header">
//           <div className="eyebrow">Our Core Strengths</div>
//           <h3 className="strengths-sub">Capabilities that make us dependable</h3>
//         </div>

//         <div className="strengths-grid" role="list">
//           {[
//             "Strong domain expertise across multiple industries.",
//             "Qualified and certified inspection professionals.",
//             "Pan-India availability of Quality Inspectors (Mechanical, E&I, Civil & Electrical).",
//             "Thorough review of reports with timely submissions across project locations.",
//             "Commitment to cost efficiency, quality assurance, and safety compliance.",
//             "NCRs analyzed with root cause identification to prevent recurrence.",
//             "Customer-centric approach focused on long-term business relationships."
//           ].map((text, i) => (
//             <div className="strength-card" key={i} role="listitem">
//               <div className="strength-icon" aria-hidden="true">
//                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
//                   <path d="M20 6L9 17L4 12" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
//                 </svg>
//               </div>
//               <div className="strength-text">{text}</div>
//             </div>
//           ))}
//         </div>

//         <div className="panel-note">
//           <small><strong>Note:</strong> We analyze NCRs thoroughly and implement corrective actions to avoid recurrence.</small>
//         </div>
//       </div>
//     </div>
//   </div>
// </section>


//       {/* Service Portfolio */}
// <section id="services" className="services-section" aria-labelledby="services-heading">
//   <div className="container">
//     <div className="services-content">
//       {/* Header with animation */}
//       <div className="section-header">
//         <div className="eyebrow" data-aos="fade-up">Service Portfolio</div>
//         <h2 id="services-heading" className="section-title" data-aos="fade-up" data-aos-delay="100">
//           Qnexa Services - What We Offer
//         </h2>
//         <div className="title-underline" data-aos="fade-up" data-aos-delay="200"></div>
//       </div>

//       {/* Intro paragraph */}
//       <div className="intro-paragraph" data-aos="fade-up" data-aos-delay="150">
//         <strong>Qnexa Services</strong> offers multi-disciplinary engineering, inspection, and consultancy services including:
//       </div>

//       {/* Service categories with hover effects */}
//       <div className="service-categories" data-aos="fade-up" data-aos-delay="200">
//         <div className="service-category-card" data-aos="zoom-in" data-aos-delay="250">
//           <div className="category-icon">⚙️</div>
//           <div className="category-content">
//             <h3>Static Equipment</h3>
//             <p>Pressure Vessels, Heat Exchangers, Structures, Pipes, Fittings, Plates, Bulk items.</p>
//           </div>
//           <div className="category-hover-effect"></div>
//         </div>

//         <div className="service-category-card" data-aos="zoom-in" data-aos-delay="300">
//           <div className="category-icon">🔄</div>
//           <div className="category-content">
//             <h3>Rotary Equipment</h3>
//             <p>Pumps, Compressors, Valves, Blowers.</p>
//           </div>
//           <div className="category-hover-effect"></div>
//         </div>

//         <div className="service-category-card" data-aos="zoom-in" data-aos-delay="350">
//           <div className="category-icon">⚡</div>
//           <div className="category-content">
//             <h3>Electrical Equipment</h3>
//             <p>Cables, Transformers, Panels, Switchgears, Circuit Breakers, Conductors.</p>
//           </div>
//           <div className="category-hover-effect"></div>
//         </div>

//         <div className="service-category-card" data-aos="zoom-in" data-aos-delay="400">
//           <div className="category-icon">🔍</div>
//           <div className="category-content">
//             <h3>Inspections</h3>
//             <p>Mechanical, E&I, and Civil Inspections across project sites.</p>
//           </div>
//           <div className="category-hover-effect"></div>
//         </div>
//       </div>

//       {/* Additional Services with animated list */}
//       <div className="additional-services" data-aos="fade-up" data-aos-delay="450">
//         <div className="services-eyebrow">Additional Services</div>
//         <div className="animated-services-grid">
//           <div className="service-item" data-aos="fade-right" data-aos-delay="500">
//             <span className="service-bullet">✓</span>
//             Verification, Evaluation, Expediting & Audits
//           </div>
//           <div className="service-item" data-aos="fade-right" data-aos-delay="550">
//             <span className="service-bullet">✓</span>
//             Project Management & Execution Support
//           </div>
//           <div className="service-item" data-aos="fade-right" data-aos-delay="600">
//             <span className="service-bullet">✓</span>
//             Tendering & Bid Management
//           </div>
//           <div className="service-item" data-aos="fade-right" data-aos-delay="650">
//             <span className="service-bullet">✓</span>
//             Strategy & Business Development
//           </div>
//           <div className="service-item" data-aos="fade-right" data-aos-delay="700">
//             <span className="service-bullet">✓</span>
//             Sourcing & Procurement Support
//           </div>
//           <div className="service-item" data-aos="fade-right" data-aos-delay="750">
//             <span className="service-bullet">✓</span>
//             Energy Efficiency Audits & Consultancy
//           </div>
//           <div className="service-item" data-aos="fade-right" data-aos-delay="800">
//             <span className="service-bullet">✓</span>
//             Safety Audits as per PNGRB and statutory guidelines
//           </div>
//         </div>
//       </div>

//       {/* CTA Button with pulse animation */}
//       <div className="cta-container" data-aos="fade-up" data-aos-delay="850">
//         <Link className="explore-btn" to="/services">
//           <span>Explore All Services</span>
//           <div className="btn-arrow">→</div>
//           <div className="btn-hover-effect"></div>
//         </Link>
//       </div>

//       {/* Conclusion with fade in */}
//       <div className="conclusion-section" data-aos="fade-up" data-aos-delay="900">
//         <h3 className="conclusion-title">Conclusion</h3>
//         <div className="conclusion-content">
//           <p className="conclusion-paragraph">
//             At Qnexa Services, we are committed to delivering cost-effective, timely, and high-quality services that bring
//             value to our clients' projects. With our strong network of qualified professionals across India, we ensure every
//             project is executed with precision, compliance, and reliability.
//           </p>

//           <div className="highlight-message" data-aos="fade-up" data-aos-delay="950">
//             <span className="sparkle">✨</span>
//             <span>We look forward to your valuable enquiries and to building a long-term, mutually beneficial business partnership.</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   </div>
// </section>
    
// {/* CLIENTS - Infinite Scroll */}
// <section className="clients-section">
//   <div className="container">
//     <div className="clients-content">
//       <div className="eyebrow">Our Trusted Partners</div>
//       <h2 className="section-title">CLIENTS</h2>

//       <div className="logo-slider">
//         <div className="logo-track">
//           {[...mainClients, ...mainClients].map((logo, idx) => (
//             <img 
//               key={idx} 
//               src={logo} 
//               alt={`client-${idx}`} 
//               className="client-logo" 
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   </div>
// </section>

//      {/* EXTENDED CLIENTS - GRID STYLE */}
// <section className="clients-section" style={{ marginTop: 40 }}>
//   <div className="container">
//     <div className="clients-content">
//       <div className="eyebrow">Long-Term Partnerships</div>
//       <h2 className="section-title">EXTENDED CLIENTS</h2>

//       <div className="extended-grid">
//         {extendedClients.map((logo, idx) => (
//           <div className="extended-card" key={idx}>
//             <img src={logo} alt={`ext-${idx}`} className="extended-logo" />
//           </div>
//         ))}
//       </div>
//     </div>
//   </div>
// </section>

  

//     </div>
//   );
// };

// export default Homepage;
// src/Homepage.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// fallback images (replace with your actual asset paths as needed)
import aboutImgDefault from "../assets/about-img.jpg";
import panelImgDefault from "../assets/panel.jpg";
import heroDefault from "../assets/hero.jpg";
import c1 from "../assets/clients/reliance.png";
import c2 from "../assets/clients/ongc.png";
import c3 from "../assets/clients/adani.png";
import c4 from "../assets/clients/tata.png";
import c5 from "../assets/clients/adani.png";
import c6 from "../assets/clients/adani.png";
import c7 from "../assets/clients/adani.png";
import c8 from "../assets/clients/adani.png";

import "./Home.css";

const Homepage = ({
  hero = heroDefault || aboutImgDefault,
  aboutImg = aboutImgDefault,
  panelImg = panelImgDefault,
  logos = {}
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const mainClients = logos.main || [c1, c2, c3, c4, c5, c6, c7, c8];      
  const extendedClients = logos.extended || [c1, c2, c3, c4, c5, c6];  

  const slides = [
    {
      id: 1,
      image: hero,
      title: "Welcome to Qnexa Services",
      description: "Professional engineering & inspection solutions across India"
    },
    {
      id: 2,
      image: aboutImg,
      title: "Reliable Inspection Services",
      description: "Quality-driven consultancy, inspection & project support"
    },
    {
      id: 3,
      image: panelImg,
      title: "Experienced Team",
      description: "Seasoned engineering entrepreneurs and certified inspectors"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((p) => (p + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((p) => (p - 1 + slides.length) % slides.length);
  const goToSlide = (index) => setCurrentSlide(index);

  return (
    <div className="home" id="home">
      {/* Background Animation */}
      <div className="animated-background">
        <div className="floating-shapes">
          <div className="floating-shape"></div>
          <div className="floating-shape"></div>
          <div className="floating-shape"></div>
          <div className="floating-shape"></div>
        </div>
      </div>

      {/* Hero Carousel Section */}
      <section className="section-container">
        <div className="hero" aria-label="Hero carousel">
          <div className="carousel">
            <div
              className="carousel-inner"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide) => (
                <div key={slide.id} className="carousel-slide" role="group" aria-roledescription="slide">
                  <img src={slide.image} alt={slide.title} />
                  <div className="carousel-content">
                    <h1>{slide.title}</h1>
                    <p>{slide.description}</p>
              
                  </div>
                </div>
              ))}
            </div>

            <button className="carousel-btn prev" onClick={prevSlide} aria-label="Previous slide">‹</button>
            <button className="carousel-btn next" onClick={nextSlide} aria-label="Next slide">›</button>

            <div className="carousel-indicators" role="tablist" aria-label="Slide indicators">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  className={`indicator ${idx === currentSlide ? "active" : ""}`}
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider">
        <div className="divider-wave"></div>
      </div>

      {/* About Section */}
      <section id="about" className="section-container about-section" aria-labelledby="about-heading">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <div className="eyebrow">About Us</div>
              <h2 id="about-heading" className="section-title">Qnexa Services</h2>

              <p className="paragraph">
                Established in 2024, <strong>Qnexa Services</strong> is a professional engineering and inspection
                solutions provider led by a team of seasoned engineering entrepreneurs. With extensive expertise,
                we serve industries such as Oil & Gas, Petrochemical, Power, Renewable Energy, Water Treatment,
                Infrastructure, and Industrial Projects.
              </p>

              <p className="paragraph">
                We deliver reliable, cost-effective consultancy, project support, and quality inspection services,
                ensuring timely execution, cost optimization, and strict compliance with international quality and
                safety standards.
              </p>

              <p className="paragraph">
                Our pan-India presence enables us to provide highly skilled and qualified Quality Inspectors in
                Mechanical, E&I, Civil, and Electrical disciplines across multiple project sites.
              </p>

              <Link className="readmore-btn" to="/about">Read More</Link>
            </div>

            <div className="about-image" aria-hidden="true">
              <img src={aboutImg} alt="Qnexa team / inspection" />
            </div>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider">
        <div className="divider-wave reverse"></div>
      </div>

      {/* Vision & Objective & Core Strengths */}
      <section className="section-container panel-section stylish-panel" aria-labelledby="vision-heading">
        <div className="container">
          <div className="panel-content stylish-grid">
            <div className="panel-left" aria-hidden="false">
              <div className="eyebrow">Guiding Principle</div>
              <h2 id="vision-heading" className="section-title">Vision</h2>

              <p className="vision-text">
                To be recognized as one of the most trusted engineering consultants and service providers delivering
                value-added solutions with excellence.
              </p>

              <div className="objective-block">
                <div className="eyebrow">Objective</div>
                <p className="paragraph">
                  To support businesses in achieving operational excellence by enhancing service quality, adopting effective
                  resource management strategies, and ensuring timely delivery with value addition.
                </p>
              </div>

              <div className="cta-row">
                <Link to="/contact" className="cta-primary">Request Proposal</Link>
               <Link
  to="/services"
  style={{
    background: "black",
    color: "yellow",
    padding: "10px 16px",
    borderRadius: "20px",
    fontWeight: "700",
    textDecoration: "none",
    display: "inline-block",
    transition: "0.3s",
  }}
  onMouseOver={(e) => {
    e.target.style.background = "yellow";
    e.target.style.color = "black";
  }}
  onMouseOut={(e) => {
    e.target.style.background = "black";
    e.target.style.color = "yellow";
  }}
>
  View Services
</Link>

              </div>
            </div>

            <div className="panel-right" aria-hidden="false">
              <div className="strengths-header">
                <div
  className="eyebrow"
  style={{ color: "black", fontWeight: "700", fontSize: "1rem" }}
>
  Our Core Strengths
</div>


                <h3 className="strengths-sub">Capabilities that make us dependable</h3>
              </div>

              <div className="strengths-grid" role="list">
                {[
                  "Strong domain expertise across multiple industries.",
                  "Qualified and certified inspection professionals.",
                  "Pan-India availability of Quality Inspectors (Mechanical, E&I, Civil & Electrical).",
                  "Thorough review of reports with timely submissions across project locations.",
                  "Commitment to cost efficiency, quality assurance, and safety compliance.",
                  "NCRs analyzed with root cause identification to prevent recurrence.",
                  "Customer-centric approach focused on long-term business relationships."
                ].map((text, i) => (
                  <div className="strength-card" key={i} role="listitem">
                    <div className="strength-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M20 6L9 17L4 12" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div className="strength-text">{text}</div>
                  </div>
                ))}
              </div>

              <div className="panel-note">
                <small><strong>Note:</strong> We analyze NCRs thoroughly and implement corrective actions to avoid recurrence.</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider">
        <div className="divider-wave"></div>
      </div>

      {/* Service Portfolio */}
      <section id="services" className="section-container services-section" aria-labelledby="services-heading">
        <div className="container">
          <div className="services-content">
            {/* Header with animation */}
            <div className="section-header">
              <div className="eyebrow" data-aos="fade-up">Service Portfolio</div>
              <h2 id="services-heading" className="section-title" data-aos="fade-up" data-aos-delay="100">
                Qnexa Services - What We Offer
              </h2>
              <div className="title-underline" data-aos="fade-up" data-aos-delay="200"></div>
            </div>

            {/* Intro paragraph */}
            <div className="intro-paragraph" data-aos="fade-up" data-aos-delay="150">
              <strong>Qnexa Services</strong> offers multi-disciplinary engineering, inspection, and consultancy services including:
            </div>

            {/* Service categories with hover effects */}
            <div className="service-categories" data-aos="fade-up" data-aos-delay="200">
              <div className="service-category-card" data-aos="zoom-in" data-aos-delay="250">
                <div className="category-icon">⚙️</div>
                <div className="category-content">
                  <h3>Static Equipment</h3>
                  <p>Pressure Vessels, Heat Exchangers, Structures, Pipes, Fittings, Plates, Bulk items.</p>
                </div>
                <div className="category-hover-effect"></div>
              </div>

              <div className="service-category-card" data-aos="zoom-in" data-aos-delay="300">
                <div className="category-icon">🔄</div>
                <div className="category-content">
                  <h3>Rotary Equipment</h3>
                  <p>Pumps, Compressors, Valves, Blowers.</p>
                </div>
                <div className="category-hover-effect"></div>
              </div>

              <div className="service-category-card" data-aos="zoom-in" data-aos-delay="350">
                <div className="category-icon">⚡</div>
                <div className="category-content">
                  <h3>Electrical Equipment</h3>
                  <p>Cables, Transformers, Panels, Switchgears, Circuit Breakers, Conductors.</p>
                </div>
                <div className="category-hover-effect"></div>
              </div>

              <div className="service-category-card" data-aos="zoom-in" data-aos-delay="400">
                <div className="category-icon">🔍</div>
                <div className="category-content">
                  <h3>Inspections</h3>
                  <p>Mechanical, E&I, and Civil Inspections across project sites.</p>
                </div>
                <div className="category-hover-effect"></div>
              </div>
            </div>

            {/* Additional Services with animated list */}
            <div className="additional-services" data-aos="fade-up" data-aos-delay="450">
              <div className="services-eyebrow">Additional Services</div>
              <div className="animated-services-grid">
                <div className="service-item" data-aos="fade-right" data-aos-delay="500">
                  <span className="service-bullet">✓</span>
                  Verification, Evaluation, Expediting & Audits
                </div>
                <div className="service-item" data-aos="fade-right" data-aos-delay="550">
                  <span className="service-bullet">✓</span>
                  Project Management & Execution Support
                </div>
                <div className="service-item" data-aos="fade-right" data-aos-delay="600">
                  <span className="service-bullet">✓</span>
                  Tendering & Bid Management
                </div>
                <div className="service-item" data-aos="fade-right" data-aos-delay="650">
                  <span className="service-bullet">✓</span>
                  Strategy & Business Development
                </div>
                <div className="service-item" data-aos="fade-right" data-aos-delay="700">
                  <span className="service-bullet">✓</span>
                  Sourcing & Procurement Support
                </div>
                <div className="service-item" data-aos="fade-right" data-aos-delay="750">
                  <span className="service-bullet">✓</span>
                  Energy Efficiency Audits & Consultancy
                </div>
                <div className="service-item" data-aos="fade-right" data-aos-delay="800">
                  <span className="service-bullet">✓</span>
                  Safety Audits as per PNGRB and statutory guidelines
                </div>
              </div>
            </div>

          

            {/* Conclusion with fade in */}
            <div className="conclusion-section" data-aos="fade-up" data-aos-delay="900">
              <h3 className="conclusion-title">Conclusion</h3>
              <div className="conclusion-content">
                <p className="conclusion-paragraph">
                  At Qnexa Services, we are committed to delivering cost-effective, timely, and high-quality services that bring
                  value to our clients' projects. With our strong network of qualified professionals across India, we ensure every
                  project is executed with precision, compliance, and reliability.
                </p>

                <div className="highlight-message" data-aos="fade-up" data-aos-delay="950">
                  <span className="sparkle">✨</span>
                  <span>We look forward to your valuable enquiries and to building a long-term, mutually beneficial business partnership.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider">
        <div className="divider-wave reverse"></div>
      </div>
    
      {/* CLIENTS - Infinite Scroll */}
      <section className="section-container clients-section">
        <div className="container">
          <div className="clients-content">
            <div className="eyebrow">Our Trusted Partners</div>
            <h2 className="section-title">CLIENTS</h2>

            <div className="logo-slider">
              <div className="logo-track">
                {[...mainClients, ...mainClients].map((logo, idx) => (
                  <img 
                    key={idx} 
                    src={logo} 
                    alt={`client-${idx}`} 
                    className="client-logo" 
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider">
        <div className="divider-wave"></div>
      </div>

      {/* EXTENDED CLIENTS - GRID STYLE */}
      <section className="section-container clients-section" style={{ marginTop: 40 }}>
        <div className="container">
          <div className="clients-content">
            <div className="eyebrow">Long-Term Partnerships</div>
            <h2 className="section-title">EXTENDED CLIENTS</h2>

            <div className="extended-grid">
              {extendedClients.map((logo, idx) => (
                <div className="extended-card" key={idx}>
                  <img src={logo} alt={`ext-${idx}`} className="extended-logo" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;