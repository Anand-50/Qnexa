import React from "react";
import "./ContactUs.css"; // create this file

const ContactUs = () => {
  return (
    <div className="contact-wrapper">

      {/* Page Heading same as About/Join Us */}
      <section className="contact-banner">
        <h1>Contact Us</h1>
      </section>

      <div className="contact-container">
        
        {/* LEFT SIDE — OFFICE DETAILS */}
        <div className="contact-left">
          <h2 className="left-title">Our Office</h2>

          <div className="office-item">
            <span className="icon">📍</span>
            <p>
              <strong>Head Office:</strong> <address className="footer-address">
              16-58/8, YSR Colony,<br />VTC:Narasaouram,
              PO:Narsapur,<br /> District: West Godavari,<br />State:Andhra Pradesh,<br />PIN Code: 534275,<br />
               India.
            </address>
            </p>
          </div>

          <div className="office-item">
            <span className="icon">📞</span>
            <p>8978418889</p>
          </div>

          <div className="office-item">
            <span className="icon">✉️</span>
            <p>mailto:info@qnexa.com</p>
          </div>

          <h2 className="left-title" style={{ marginTop: "28px" }}>Business Hours</h2>

          <div className="office-item">
            <span className="icon">⏳</span>
            <p>Monday - Saturday: 09:30 to 18:30</p>
          </div>

          <div className="office-item">
            <span className="icon">⏳</span>
            <p>Sunday - Closed</p>
          </div>
        </div>

        {/* RIGHT SIDE — FORM */}
        <div className="contact-right">
          <h2 className="right-title">Get In Touch</h2>
          <p className="right-sub">Let's connect and explore how our solutions can empower your success.</p>

          <div className="form-row">
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
          </div>

          <input type="text" placeholder="Company Name" className="full-input" />

          <select className="full-input">
            <option>What service you require?</option>
            <option>Web Development</option>
            <option>Mobile App Development</option>
            <option>Cloud Services</option>
          </select>

          <select className="full-input">
            <option>From where did you hear about us?</option>
            <option>Google</option>
            <option>Facebook</option>
            <option>LinkedIn</option>
            <option>Friend / Referral</option>
          </select>

          <textarea placeholder="Message" rows="6" className="full-input"></textarea>

          <div className="consent">
            <input type="checkbox" />
            <p>
              I affirm that I have carefully reviewed the Data Protection Declaration.
              I hereby grant consent for the utilization of my personal data in
              alignment with the principles delineated within the Data Protection Declaration.
            </p>
          </div>

          <button className="send-btn">SEND MESSAGE</button>
        </div>

      </div>
    </div>
  );
};

export default ContactUs;
