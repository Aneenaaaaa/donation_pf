import React from 'react';
import './About.css';
import Footer from '../Components/Footer';
import HomeNavbar from '../Components/HomeNavbar';

const About = () => {
  return (
    <div className="about-page">
      <HomeNavbar />

      {/* Hero Section */}
      <header className="about-hero">
        <h1>About DonationPlatform</h1>
        <p className="hero-subtitle">
          Connecting hearts, creating impact, and empowering communities.
        </p>
      </header>

      {/* Mission Section */}
      <section className="about-section mission">
        <h2>Our Mission</h2>
        <p>
          At <strong>DonationPlatform</strong>, our mission is to bridge the gap between generous donors and communities in need. 
          We strive to make giving transparent, accessible, and meaningful so that every contribution truly makes a difference.
        </p>
      </section>

      {/* Vision Section */}
      <section className="about-section vision">
        <h2>Our Vision</h2>
        <p>
          We envision a world where generosity is celebrated, and social impact is tangible. 
          By leveraging technology and community partnerships, we aim to transform the way people give, 
          creating sustainable solutions that empower communities.
        </p>
      </section>

      {/* Values Section */}
      <section className="about-section values">
        <h2>Our Core Values</h2>
        <ul>
          <li><strong>Transparency:</strong> Every donation is tracked, and updates are shared with donors.</li>
          <li><strong>Integrity:</strong> We uphold honesty and accountability in all our processes.</li>
          <li><strong>Compassion:</strong> We believe in empathetic action and supporting people in need.</li>
          <li><strong>Community:</strong> We collaborate with local organizations to ensure maximum impact.</li>
          <li><strong>Innovation:</strong> We use technology to simplify giving and maximize efficiency.</li>
        </ul>
      </section>

      {/* How It Works */}
      <section className="about-section how-it-works">
        <h2>How It Works</h2>
        <p>
          1. <strong>Sign Up:</strong> Create an account as a donor or NGO. <br />
          2. <strong>Browse Campaigns:</strong> Explore verified projects in need of support. <br />
          3. <strong>Donate:</strong> Make secure and transparent donations online. <br />
          4. <strong>Track Impact:</strong> Receive updates and stories on how your donation helped communities. <br />
          5. <strong>Empower:</strong> Contribute to long-term social change and help build stronger communities.
        </p>
      </section>

      {/* Team Section */}
      <section className="about-section team">
        <h2>Meet Our Team</h2>
        <p>
          Our team is made up of passionate individuals committed to making social impact. 
          From software developers to community managers, everyone at <strong>DonationPlatform</strong> 
          works tirelessly to ensure that your contributions reach the right hands.
        </p>
      </section>

      {/* Call to Action */}
      <section className="about-section join-us">
        <h2>Join Us</h2>
        <p>
          Be a part of the movement. Whether you’re donating, volunteering, or spreading awareness, 
          you are helping build a world where generosity transforms lives. 
          Every action counts.
        </p>
        <button className="cta-button" onClick={() => window.location.href='/register'}>
          Get Started
        </button>
      </section>

      <Footer />
    </div>
  );
};

export default About;
