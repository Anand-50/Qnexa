// src/pages/About.jsx
import React, { useState } from "react";
import "./About.css";
import aboutImg from "../assets/about-img.jpg"; // left column image

// sector images - place these files into /src/assets/
import renewableImg from "../assets/about-img.jpg";
import infraImg from "../assets/about-img.jpg";
import petroImg from "../assets/about-img.jpg";
import foodImg from "../assets/about-img.jpg";
import oilgasImg from "../assets/about-img.jpg";
import pharmaImg from "../assets/about-img.jpg";
import manufImg from "../assets/about-img.jpg";
import powerImg from "../assets/about-img.jpg";
import cryoImg from "../assets/about-img.jpg";

// MD photo
import paragImg from "../assets/about-img.jpg"; // MD image

const About = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  const sections = [
    {
      title: "A Customer-Centric Approach",
      content:
        "At Qnexa Services, we prioritize our clients' needs above all else. We deliver innovative and independent technical and quality services that exceed expectations, listening attentively to understand unique requirements and delivering tailored solutions.",
    },
    {
      title: "Extensive Presence Across India",
      content:
        "With a pan-India presence, we are positioned to serve clients efficiently. Our extensive network ensures seamless connectivity and accessibility, enabling us to enhance product integrity, quality, safety, and efficiency across multiple sectors.",
    },
    {
      title: "Leveraging Digital Infrastructure",
      content:
        "We harness digital platforms to provide constant accessibility for our clients anytime and anywhere. Through technology we streamline processes, enhance communication, and deliver real-time insights to drive business success.",
    },
    {
      title: "Our Commitment to Excellence",
      content:
        "Every member of Qnexa Services is committed to upholding high standards of professionalism, integrity, and expertise. We continuously strive for excellence, ensuring clients receive the best quality services and solutions.",
    },
    {
      title: "Partner with Us",
      content:
        "Whether you require technical inspection, verification, or conformity assessment services, Qnexa Services is your trusted partner for success. Join hands with us to elevate your business to new heights.",
    },
  ];

  const sectors = [
    { title: "Renewable Energy", img: renewableImg },
    { title: "Infrastructure Development", img: infraImg },
    { title: "Petrochemicals", img: petroImg },
    { title: "Food Industry", img: foodImg },
    { title: "Oil & Gas", img: oilgasImg },
    { title: "Pharmaceuticals", img: pharmaImg },
    { title: "Manufacturing", img: manufImg },
    { title: "Power Generation", img: powerImg },
    { title: "Cryogenics", img: cryoImg },
  ];

  return (
    <div className="about-page">
      <div className="about-banner">
        <h1>About</h1>
      </div>

      <div className="about-body">
        {/* Intro */}
        <div className="about-intro">
          <p>
            Welcome to <strong>Qnexa Services</strong>, established in 2024. We are a professional
            engineering and inspection solutions provider led by a team of seasoned engineering
            entrepreneurs serving sectors like Oil & Gas, Petrochemical, Power, Renewable Energy,
            Water Treatment, Infrastructure, and Industrial Projects.
          </p>

          <p>
            We deliver reliable, cost-effective consultancy, project support, and quality inspection
            services, ensuring timely execution, cost optimization, and strict compliance with
            international quality and safety standards.
          </p>

          <p>
            Our pan-India presence enables us to provide highly skilled and qualified Quality Inspectors
            in Mechanical, E&I, Civil, and Electrical disciplines across multiple project sites.
          </p>
        </div>

        {/* Left image + Right accordion */}
        <div className="about-two-col">
          <div className="left-image">
            <img src={aboutImg} alt="Qnexa" />
          </div>

          <div className="right-accordion">
            {sections.map((s, idx) => (
              <div key={idx} className="accordion-box">
                <div
                  className="accordion-head"
                  role="button"
                  onClick={() => toggle(idx)}
                  onKeyDown={() => toggle(idx)}
                  tabIndex={0}
                >
                  <span className={`symbol ${openIndex === idx ? "open" : ""}`}>
                    {openIndex === idx ? "−" : "+"}
                  </span>
                  <div className="heading-and-line">
                    <h3 className="acc-title">{s.title}</h3>
                    <div className="acc-underline" />
                  </div>
                </div>

                <div
                  className={`accordion-body ${openIndex === idx ? "show" : ""}`}
                  aria-hidden={openIndex !== idx}
                >
                  <p>{s.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Straight bottom-statement line under images and content */}
        <div className="bottom-statement-line">
          We take immense pride in our expanding portfolio of services that cater to multinational
          corporations, global and national companies, as well as medium and small-scale industries
          across diverse sectors.
        </div>

        {/* Sectors Section */}
        <div className="sectors-wrapper">
          <div className="sectors-intro">
            <div className="small-title">Diverse Horizons</div>
            <h2 className="sectors-main-title">SECTORS</h2>
          </div>

          <div className="sectors-grid">
            {sectors.map((item, i) => (
              <div key={i} className="sector-card">
                <div className="sector-image">
                  <img src={item.img} alt={item.title} />
                </div>
                <div className="sector-caption">{item.title}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Management (MD) Section - left photo, right content */}
        <div className="md-section">
          <div className="md-image">
            <img src={paragImg} alt="Parag Wadekar" />
          </div>

          <div className="md-content">
            <h3 className="md-name">Parag Wadekar</h3>
            <div className="md-role">Managing Director</div>

            <p>
              Mr. Parag Wadekar stands as a cornerstone of excellence and expertise. His journey in the
              realm of critical project management and technical inspection has been marked by an
              unwavering commitment to setting unparalleled benchmarks.
            </p>

            <p>
              As a seasoned professional, Mr. Wadekar brings forth an extensive wealth of experience in
              spearheading and successfully navigating top-tier critical projects. His leadership has
              been instrumental in ensuring adherence to stringent quality standards, thereby fortifying
              the foundations of various industries.
            </p>

            <p>
              His vision aligns seamlessly with the ethos of Qnexa Services, an entity at the vanguard
              of setting new paradigms in technical inspection, verification, and conformity assessment.
              With Mr. Parag Wadekar at the helm, the organization continues its unwavering pursuit of
              delivering unparalleled quality and technical services, ensuring client satisfaction at every juncture.
            </p>
          </div>
        </div>

        {/* QUALITY POLICY section */}
        <section className="quality-policy">
          <div className="quality-inner">
            <div className="quality-left">
              <h2>QUALITY POLICY</h2>

              <p>
                At <strong>Qnexa Services</strong>, our primary emphasis is on continuous improvement, backed
                by disciplined inspection methodologies and a commitment to meet and exceed industry benchmarks.
                Impartiality, integrity and technical competence are central to every service we deliver.
              </p>

              <p>
                Customer satisfaction is our cornerstone. We aim to deliver reliable, timely and compliant inspection
                and consultancy services that help our clients manage project risk, optimize costs, and achieve
                regulatory compliance across sectors.
              </p>

              <p>
                We promote ethical practices, invest in staff competency, and embrace digital tools to ensure consistent
                quality. Environmental stewardship & safety remain core considerations in our operations.
              </p>

              <button className="download-btn" aria-label="Download Policy">
                DOWNLOAD POLICY <span className="download-icon">⬇</span>
              </button>
            </div>

            <div className="quality-right">
              <div className="quality-card">
                <h4>Quality Objective</h4>

                <ul className="quality-list">
                  <li>Deliver technically precise, reliable and value-added inspection services.</li>
                  <li>Enhance client satisfaction by consistently meeting quality requirements.</li>
                  <li>Ensure impartiality and objectivity across all services and interactions.</li>
                  <li>Commit to continual improvement of processes to exceed industry benchmarks.</li>
                  <li>Continuously develop personnel competence and innovation in our services.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        {/* ========== HSE POLICY SECTION ========== */}
<section className="hse-section" aria-label="HSE Policy">
  <div className="hse-inner">
    <div className="hse-left">
      <h2>HSE POLICY</h2>

      <p>
        At <strong>Qnexa Services</strong>, we are dedicated to fostering a robust culture of Health,
        Safety, and Environment (HSE) across all aspects of our business. We aim to provide a safe
        workplace where employees, visitors and stakeholders take responsibility for their own safety
        while contributing to a sustainable environment.
      </p>

      <p>
        Our commitment to HSE applies across our offices and project sites. Through continuous
        improvement, training and adherence to best practices, we ensure a compliant, safe, and
        environmentally conscious work environment. Safety is a shared priority, supporting
        sustainable growth and operational excellence.
      </p>

      <a href="/policies/hse-policy.pdf" className="download-btn hse-download" download>
        DOWNLOAD POLICY <span className="download-icon">⬇</span>
      </a>
    </div>

    <div className="hse-right">
      <div className="hse-card">
        <h4>Key Objective</h4>
        <ul className="hse-list">
          <li>Build a strong HSE system at corporate level and make sure it's part of daily work.</li>
          <li>Use resources wisely, reduce waste and adopt eco-friendly practices.</li>
          <li>Identify and remove hazards, involving employees to reduce health & safety risks.</li>
          <li>Continuously train employees and stakeholders on HSE policies and safe practices.</li>
          <li>Encourage personal responsibility for HSE in communications and meetings.</li>
          <li>Follow all relevant HSE laws and regularly update our policies to stay compliant.</li>
          <li>Regularly monitor and review our HSE performance.</li>
        </ul>
      </div>
    </div>
  </div>
</section>
{/* ========== CORE VALUES SECTION ========== */}
<section className="core-values-section">
  <div className="core-values-inner">

    <div className="core-title-block">
      <div className="core-small-title">Driving Principles</div>
      <h2 className="core-main-title">CORE VALUES</h2>

      <p className="core-desc">
        At Qnexa Services, our team of competent engineers ensures that all inspections, 
        installations, and technical services meet required regulatory and performance standards. 
        Our professionals carry extensive hands-on experience across multiple industries, enabling 
        them to navigate complex engineering challenges with precision and integrity.
      </p>
    </div>

    <div className="core-grid">

      {/* 1 */}
      <div className="core-card">
        <div className="core-icon">👥</div>
        <h3>Technical Expertise</h3>
        <p>
          Delivering top-quality technical services and performance standards through skilled professionals.
        </p>
      </div>

      {/* 2 */}
      <div className="core-card">
        <div className="core-icon">✨</div>
        <h3>Commitment to Excellence</h3>
        <p>
          Consistently achieving exceptional outcomes in quality, performance, and client satisfaction.
        </p>
      </div>

      {/* 3 */}
      <div className="core-card">
        <div className="core-icon">🌿</div>
        <h3>Sustainability</h3>
        <p>
          Promoting continuous learning and adopting environmentally conscious quality standards.
        </p>
      </div>

      {/* 4 */}
      <div className="core-card">
        <div className="core-icon">🛡</div>
        <h3>Integrity</h3>
        <p>
          Upholding honesty, transparency, and strong ethical conduct throughout all operations.
        </p>
      </div>

      {/* 5 */}
      <div className="core-card">
        <div className="core-icon">⚙️</div>
        <h3>Continuous Improvement</h3>
        <p>
          Fostering a culture of ongoing learning, innovation, and process enhancement.
        </p>
      </div>

      {/* 6 */}
      <div className="core-card">
        <div className="core-icon">🌍</div>
        <h3>Responsible Stewardship</h3>
        <p>
          Managing resources wisely while reducing environmental and operational risks.
        </p>
      </div>

      {/* 7 — centered last card */}
      <div className="core-card core-last">
        <div className="core-icon">🤝</div>
        <h3>Social Responsibility</h3>
        <p>
          Contributing positively to society and uplifting communities through responsible actions.
        </p>
      </div>

    </div>

  </div>
</section>
<section className="presence-section">
  <div className="presence-inner">
    <div className="presence-left">
      <div className="small-title">Uncover Extensive Coverage</div>
      <h2 className="presence-main-title">OUR PRESENCE</h2>
      <p className="presence-desc">
        Experience the depth of Qnexa Services' technical expertise across India, delivered
        through strong regional connections and local knowledge. Our nationwide reach enables
        us to provide seamless support and specialized solutions, ensuring clients benefit from
        expert guidance across diverse industries and locations throughout India.
      </p>

      <h4 className="presence-loc-title">Locations</h4>
      <ul className="presence-locations">
        <li>✔ Head Office - info@qnexa.com</li>
        {/* add more items if needed */}
      </ul>
    </div>

    <div className="presence-right">
      <h4 className="presence-contact-title">Do you have any questions or comments? Contact Us!</h4>
      <div className="presence-ctas">
        <a className="btn btn-mail" href="mailto:info@qnexa.com">SEND MAIL</a>
        <a className="btn btn-call" href="tel:+918591929410">+91 859 192 9410</a>
      </div>
    </div>
  </div>

  {/* ========== MAP AREA ========== */}
  <div className="presence-map">
    {/* ---- OPTION A: Google My Maps / Google Maps IFRAME (fast) ---- */}

    <iframe
       src="https://maps.app.goo.gl/B1f5z1VfqJdusb1u9" 
      width="100%"
      height="420"
      style={{ border: 0 }}
      allowFullScreen=""
      loading="lazy"
      title="Qnexa Locations"
    />

  </div>
</section>

      </div>
    </div>
  );
};

export default About;
