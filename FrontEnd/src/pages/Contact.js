import React, { useState } from "react";
import axios from "axios";
import "./Contact.css";
import HomeNavbar from "../Components/HomeNavbar";
import Footer from "../Components/Footer";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const [emailError, setEmailError] = useState("");

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Standard Email Regex
    return regex.test(email);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData(prev => ({ ...prev, [id]: value }));

    // ✅ Real-time email validation
    if (id === "email") {
      if (!validateEmail(value)) {
        setEmailError("⚠️ Please enter a valid email address");
      } else {
        setEmailError("");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ❌ Prevent submission if email is invalid
    if (!validateEmail(formData.email)) {
      setEmailError("❌ Invalid email! Please correct it before submitting.");
      return;
    }

    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/contact`, formData);
      setStatus(res.data.message);
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus(err.response?.data?.error || "Something went wrong. Please try again.");
    }
  };

  return (
    <div>
      <HomeNavbar />
      <div className="contact-container">
        <h2>Contact Us</h2>
        <p>We'd love to hear from you! Fill out the form below or reach us at:</p>
        <p className="contact-info">
          📧 Email: support@donationplatform.com <br />
          📞 Phone: +91 98765 43210
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Your Email</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            {/* ⚠️ Warning message */}
            {emailError && <p className="error-text">{emailError}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="5"
              placeholder="Type your message"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="contact-btn" disabled={emailError !== ""}>
            Send Message
          </button>

          {status && <p className="status-message">{status}</p>}
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
