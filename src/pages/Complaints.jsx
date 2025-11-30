import React, { useState } from "react";
import "./Complaints.css";

const Complaints = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    organization: "",
    nature: "",
    incident: "",
    resolution: "",
    consent: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    // basic email pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (form.email && !emailPattern.test(form.email)) errs.email = "Enter a valid email";
    if (!form.nature.trim()) errs.nature = "Please describe nature of complaint";
    if (!form.incident.trim()) errs.incident = "Please provide incident details";
    if (!form.consent) errs.consent = "Consent is required";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      // Replace this with real submit (API call)
      console.log("Submitting complaint:", form);
      alert("Complaint submitted. Thank you!");
      setForm({
        name: "",
        email: "",
        organization: "",
        nature: "",
        incident: "",
        resolution: "",
        consent: false,
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="complaints-page">
      {/* Banner same style as About */}
      <div className="complaints-banner">
        <h1>REGISTER COMPLAINT / APPEAL</h1>
      </div>

      <div className="complaints-body">
        <div className="complaints-inner">
          <div className="complaints-intro">
            <p className="lead">
              Your satisfaction is our priority, and we understand that sometimes issues may arise.
              We're committed to resolving them promptly and ensuring your experience with us remains positive.
              Please take a moment to fill out the form below with details of your complaint, and our dedicated team
              will address it with the utmost attention and care.
            </p>

            <p>
              At Qnexa Services, we value transparency and open communication. Your feedback helps us identify areas
              for improvement and enhance our services. Every complaint submitted will be thoroughly reviewed, and
              appropriate actions will be taken to resolve the issue to your satisfaction.
            </p>
          </div>

          <form className="complaint-form" onSubmit={handleSubmit} noValidate>
            <div className="row two-cols">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Name"
                />
                {errors.name && <div className="field-error">{errors.name}</div>}
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                />
                {errors.email && <div className="field-error">{errors.email}</div>}
              </div>
            </div>

            <div className="field full">
              <label htmlFor="organization">Organization Name</label>
              <input
                id="organization"
                name="organization"
                value={form.organization}
                onChange={handleChange}
                placeholder="Organization Name"
              />
            </div>

            <div className="field full">
              <label htmlFor="nature">Nature of Complaint</label>
              <textarea
                id="nature"
                name="nature"
                value={form.nature}
                onChange={handleChange}
                placeholder="Nature of Complaint"
                rows="5"
              />
              {errors.nature && <div className="field-error">{errors.nature}</div>}
            </div>

            <div className="field full">
              <label htmlFor="incident">Incident Detail</label>
              <textarea
                id="incident"
                name="incident"
                value={form.incident}
                onChange={handleChange}
                placeholder="Incident Detail"
                rows="6"
              />
              {errors.incident && <div className="field-error">{errors.incident}</div>}
            </div>

            <div className="field full">
              <label htmlFor="resolution">Desired Resolution</label>
              <textarea
                id="resolution"
                name="resolution"
                value={form.resolution}
                onChange={handleChange}
                placeholder="Desired Resolution"
                rows="4"
              />
            </div>

            <div className="consent-row">
              <label className="consent">
                <input
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={handleChange}
                />
                <span>
                  I affirm that I have carefully reviewed the Data Protection Declaration. I hereby grant consent
                  for the utilization of my personal data in alignment with the principles delineated within the Data
                  Protection Declaration.
                </span>
              </label>
              {errors.consent && <div className="field-error">{errors.consent}</div>}
            </div>

            <div className="form-actions">
              <button type="submit" className="submit-btn">Submit Complaint</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Complaints;
