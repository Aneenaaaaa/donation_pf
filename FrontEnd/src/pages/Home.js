import React from "react";
import Slider from "react-slick";
import "./Home.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Home = () => {
  const slides = [
    {
      title: "Welcome to Donation Platform",
      description: "Make a difference by helping those in need.",
      buttonText: "Donate Now",
      link: "/donate",
    },
    {
      title: "Support Education",
      description: "Help children access quality education.",
      buttonText: "Support Now",
      link: "/donate",
    },
    {
      title: "Disaster Relief",
      description: "Aid communities affected by natural disasters.",
      buttonText: "Contribute",
      link: "/donate",
    },
  ];

const settings = {
  dots: true,
  infinite: true,
  speed: 300,        // faster slide transition (default 600 → 300ms)
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000, // faster autoplay (default 5000ms → 3000ms)
  arrows: false,
  accessibility: true,
  pauseOnHover: true,
  cssEase: "ease-in-out" // smooth and snappy transition
};


  return (
    <main className="home">
      <section className="hero-carousel">
        <Slider {...settings}>
          {slides.map((slide, index) => (
            <div key={index} className="carousel-slide">
              <div className="carousel-overlay" />
              <div className="carousel-content">
                <h1 className="carousel-title">{slide.title}</h1>
                <p className="carousel-desc">{slide.description}</p>
                <a className="cta-button" href={slide.link} aria-label={slide.buttonText}>
                  {slide.buttonText}
                </a>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      <section className="features">
        <div className="feature">
          <div className="feature-icon">🤝</div>
          <h2>Trusted Platform</h2>
          <p>We connect verified donors and recipients securely.</p>
        </div>

        <div className="feature">
          <div className="feature-icon">🔍</div>
          <h2>Transparent Process</h2>
          <p>Track your donations and see the real impact you make.</p>
        </div>

        <div className="feature">
          <div className="feature-icon">🌱</div>
          <h2>Community Support</h2>
          <p>Join thousands of generous people making positive change.</p>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-inner">
          <h3>Ready to help today?</h3>
          <a className="cta-primary" href="/donate">Get Started</a>
        </div>
      </section>
    </main>
  );
};

export default Home;