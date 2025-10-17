import React from 'react';
import './About.css';
const About = () => {
  return (
    <div className="about-page">
      <header className="about-header">
        <h1>About Us</h1>
      </header>
      <section className="about-content">
        <p>
          Welcome to <strong>DonationPlatform</strong> — where kindness meets purpose. 
          We connect donors and communities in need, ensuring that your contributions 
          reach the right hands and create a meaningful impact.
        </p>
        <p>
          Our mission is simple: <em>empower people to give back</em>. 
          From education to healthcare, from disaster relief to local campaigns, 
          we ensure transparency, trust, and community-driven support.
        </p>
        <p>
          Join us in building a world where generosity transforms lives. 
          Every donation, no matter how small, makes a difference.
        </p>
      </section>
    </div>
  );
};

export default About;