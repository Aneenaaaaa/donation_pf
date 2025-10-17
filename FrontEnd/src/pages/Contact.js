// src/pages/Contact.js
import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      <h2>Contact Us</h2>
      <p>We’d love to hear from you! Fill out the form below or reach us at:</p>
      <p className="contact-info">
        📧 Email: support@donationplatform.com <br />
        📞 Phone: +91 98765 43210
      </p>

      <form className="contact-form" onSubmit={(e)=>e.preventDefault()}>
        <div className="form-group">
          <label htmlFor="name">Your Name</label>
          <input type="text" id="name" placeholder="Enter your name" />
        </div>

        <div className="form-group">
          <label htmlFor="email">Your Email</label>
          <input type="email" id="email" placeholder="Enter your email" />
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea id="message" rows="5" placeholder="Type your message"></textarea>
        </div>

        <button type="submit" className="contact-btn">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;