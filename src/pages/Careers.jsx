import React from "react";
import "./Careers.css";

/**
 * Use the provided local image path (developer file) for the Join Us hero image:
 * "/mnt/data/745cbc2e-0bd2-4324-b362-3a925b7cae17.png"
 *
 * If you're bundling with CRA or similar, you can also import it:
 * import joinImg from '../assets/join-image.png';
 */

const Careers = () => {
  const careerData = [
    {
      id: 1,
      title: "Frontend Developer",
      description:
        "Build beautiful, responsive user interfaces using modern React and CSS frameworks.",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    },
    {
      id: 2,
      title: "UX Designer",
      description: "Create intuitive user experiences and design systems that users love.",
      image:
        "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1000&q=80",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    },
    {
      id: 3,
      title: "Data Scientist",
      description:
        "Transform data into insights and build machine learning models that drive decisions.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    },
    {
      id: 4,
      title: "DevOps Engineer",
      description: "Automate infrastructure and ensure seamless deployment pipelines.",
      image:
        "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1000&q=80",
      gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    },
    {
      id: 5,
      title: "Product Manager",
      description:
        "Lead product strategy and work with cross-functional teams to deliver value.",
      image:
        "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1000&q=80",
      gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
    },
    {
      id: 6,
      title: "Backend Engineer",
      description: "Build scalable APIs and robust server-side systems.",
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
      gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    },
  ];

  const testimonial = {
    name: "Sarah Chen",
    role: "Lead Designer",
    text:
      "Joining this team transformed my career. The culture of innovation and support is incredible.",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=500&q=80",
  };

  return (
    <div>
      {/* ====== Careers Section (existing) ====== */}
      <div className="careers-page">
        <section className="careers-banner">
          <h1>Join Our Team</h1>
        </section>

        <div className="careers-body">
          <section className="careers-intro">
            <div className="intro-left">
              <h2>Build the Future With Us</h2>
              <p>
                We're looking for passionate individuals who want to make a difference.
                At our company, you'll work on cutting-edge projects with a team that
                values innovation, collaboration, and personal growth.
              </p>
            </div>

            <div className="intro-right">
              <div className="testimonial">
                <img src={testimonial.avatar} alt={testimonial.name} />
                <div className="testimonial-text">
                  <p>"{testimonial.text}"</p>
                  <div className="t-meta">
                    {testimonial.name} • {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="careers-grid">
            {careerData.map((career) => (
              <CareerCard key={career.id} career={career} />
            ))}
          </section>

          <section className="careers-quote">
            <p className="quote-text">
              "Ready to start your journey? We're excited to hear from passionate
              individuals who want to make an impact. Let's build something amazing
              together."
            </p>
          </section>
        </div>
      </div>
{/* ====== Divider between Careers & Join Us ====== */}
<div className="careers-joinus-divider"></div>
      {/* ====== Join Us / Contact Section (added after careers) ====== */}
      <JoinUs />
    </div>
  );
};

/* CareerCard component (keeps your rectangular design) */
const CareerCard = ({ career }) => {
  return (
    <div className="career-card-rectangular">
      <div
        className="card-image-section"
        style={{
          backgroundImage: `url(${career.image})`,
          "--card-gradient": career.gradient,
        }}
      >
        <div className="card-gradient-overlay" />
        <div className="card-title-wrapper">
          <h3 className="card-title">{career.title}</h3>
        </div>
      </div>

      <div className="card-content">
        <p className="card-description">{career.description}</p>
        <div className="card-actions">
          <button className="apply-btn">Learn More</button>
          <div className="card-decoration">
            <span className="decoration-dot" />
            <span className="decoration-dot" />
            <span className="decoration-dot" />
          </div>
        </div>
      </div>
    </div>
  );
};

/* JoinUs component — large image on right, form on left (matches screenshot) */
const JoinUs = () => {
  // Local image path provided by developer — will render the screenshot-like hero image
  const heroImage = "/mnt/data/745cbc2e-0bd2-4324-b362-3a925b7cae17.png";

  return (
    <section className="joinus-section" style={{ background: "#f7f8fb", padding: "34px 0" }}>
      <div className="joinus-container" style={{ maxWidth: 1200, margin: "0 auto", display: "flex", gap: 28, padding: "0 20px" }}>
        {/* Left: form */}
        <div className="joinus-left" style={{ flex: "1 1 55%" }}>
          <h1 className="joinus-title" style={{ fontSize: 42, color: "#0b1350", margin: 0 }}>
            Join Us
          </h1>
          <p className="joinus-subtitle" style={{ marginTop: 12, color: "#36445f", lineHeight: 1.9 }}>
            At DYC Global, we're always on the lookout for passionate individuals who share our vision for excellence.
          </p>

          <form className="joinus-form" style={{ marginTop: 18 }}>
            <div className="form-row" style={{ display: "flex", gap: 16 }}>
              <input className="input-field" type="text" placeholder="Name" style={inputStyle} />
              <input className="input-field" type="email" placeholder="Email" style={inputStyle} />
            </div>

            <div style={{ marginTop: 18 }}>
              <label style={{ display: "block", background: "#fff", borderRadius: 6, padding: 10, border: "1px solid #e1e4ea" }}>
                <input type="file" name="resume" style={{ display: "inline-block" }} />
              </label>
            </div>

            <div style={{ marginTop: 18 }}>
              <textarea placeholder="Message" rows="8" style={textareaStyle}></textarea>
            </div>

            <div style={{ marginTop: 26, color: "#9aa3b3", fontSize: 14, display: "flex", gap: 12, alignItems: "flex-start" }}>
              <input type="checkbox" id="consent" />
              <label htmlFor="consent">
                I affirm that I have carefully reviewed the Data Protection Declaration. I hereby grant consent for the
                utilization of my personal data in alignment with the principles delineated within the Data Protection Declaration.
              </label>
            </div>

            <div style={{ marginTop: 18 }}>
              <button type="submit" className="apply-btn" style={{ padding: "10px 20px" }}>
                Submit
              </button>
            </div>
          </form>
        </div>

        {/* Right: big image (rounded corners like screenshot) */}
        <div className="joinus-right" style={{ flex: "0 0 42%", display: "flex", justifyContent: "center", alignItems: "flex-start" }}>
          <div style={{ width: "100%", borderRadius: 12, overflow: "hidden", boxShadow: "0 12px 36px rgba(12,18,48,0.08)" }}>
            <img
              src={heroImage}
              alt="Join us"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

/* Inline styles used for the form inputs (keeps file short) */
const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: 8,
  border: "1px solid #e1e4ea",
  fontSize: 15,
  outline: "none",
  background: "#fff",
};

const textareaStyle = {
  width: "100%",
  padding: "14px",
  borderRadius: 8,
  border: "1px solid #e1e4ea",
  fontSize: 15,
  resize: "vertical",
  background: "#fff",
};

export default Careers;
