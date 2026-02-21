import React, { useState, useEffect } from "react";
import FeedbackDashboard from "../FeedbackDashboardPage/FeedbackDashboard";
import "./HomePage.css";

const heroSlides = [
  {
    title: "Empowering Indian Agriculture",
    desc1: "Discover modern solutions for crop management, prediction, and sustainable farming.",
    desc2: "Get started with AI-powered recommendations and government support.",
    img: "/src/assets/hero1.png"
  },
  {
    title: "Smart Crop Prediction",
    desc1: "Leverage AI and data to maximize your yield and make informed decisions.",
    desc2: "Try our crop prediction tool for your region and soil type.",
    img: "/src/assets/hero2.png"
  },
  {
    title: "Government Schemes & Support",
    desc1: "Access the latest schemes, subsidies, and expert guidance for farmers.",
    desc2: "Stay updated and benefit from new opportunities.",
    img: "/src/assets/hero3.png"
  },
];

const testimonials = [
  {
    name: "Ravi Kumar",
    role: "Farmer, Punjab",
    text: "This platform helped me choose the right crop and fertilizer for my land. My yield increased by 30%!"
  },
  {
    name: "Dr. Meera Singh",
    role: "Agronomist",
    text: "A user-friendly tool for both farmers and experts. The government scheme section is especially useful."
  },
  {
    name: "Priya Sharma",
    role: "Farmer, Maharashtra",
    text: "The AI-powered recommendations made a huge difference in my crop planning. I feel more confident every season!"
  },
  {
    name: "Amit Patel",
    role: "Agricultural Consultant",
    text: "The platform’s insights and data visualization tools are top-notch. I recommend it to all my clients."
  },
  {
    name: "Sunita Verma",
    role: "Policy Advisor",
    text: "Easy access to government schemes and expert advice makes this platform a must-have for modern agriculture."
  }
];

const faqs = [
  {
    q: "How does crop prediction work?",
    a: "We use AI models and real-time data to recommend the best crops for your region and soil type."
  },
  {
    q: "Is the platform free for farmers?",
    a: "Yes, all core features and government scheme information are free for registered users."
  },
  {
    q: "How do I access fertilizer recommendations?",
    a: "Simply enter your crop and soil details to receive personalized fertilizer suggestions."
  },
  {
    q: "Can I get updates on new government schemes?",
    a: "Yes, our platform regularly updates with the latest schemes and subsidies for farmers."
  },
  {
    q: "Is my data secure on this platform?",
    a: "We use industry-standard security measures to protect your personal and agricultural data."
  }
];

const HomePage = () => {
  const [slide, setSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  const [showDashboard, setShowDashboard] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setSlide((slide + 1) % heroSlides.length);
  const prevSlide = () => setSlide((slide - 1 + heroSlides.length) % heroSlides.length);

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div
          className="hero-slider-wrapper"
          style={{ transform: `translateX(-${slide * (100 / heroSlides.length)}%)` }}
        >
          {heroSlides.map((slideData, idx) => (
            <div
              className={`hero-slide${slide === idx ? " active" : ""}`}
              key={idx}
              style={{ backgroundImage: `url(${slideData.img})` }}
            >
              <div className="hero-content">
                <h1 className="hero-slogan">{slideData.title}</h1>
                <p className="hero-desc">{slideData.desc1}<br />{slideData.desc2}</p>
                <button className="hero-cta">New Crop Prediction</button>
              </div>
            </div>
          ))}
        </div>
        <div className="hero-dots">
          {heroSlides.map((_, idx) => (
            <span
              key={idx}
              className={`dot${slide === idx ? " active" : ""}`}
              onClick={() => setSlide(idx)}
            ></span>
          ))}
        </div>
      </section>

      {/* Project Description + Video Section */}
      <section className="project-desc-section">
        <div className="project-desc-flex">
          <div className="project-desc-text">
            <h2>About the Project</h2>
            <p className="project-mission">
              Our mission is to empower farmers and agricultural professionals with cutting-edge technology and actionable insights. By leveraging AI and data-driven solutions, we aim to transform crop management and boost productivity across India.
            </p>
            <ul className="project-features">
              <li>AI-powered crop prediction tailored to your region and soil type</li>
              <li>Personalized fertilizer recommendations for optimal yield</li>
              <li>Easy access to the latest government schemes and subsidies</li>
              <li>Expert guidance and resources for sustainable agriculture</li>
              <li>Modern, user-friendly interface for seamless experience</li>
            </ul>
          </div>
          <div className="project-desc-video">
            <iframe
              width="100%"
              height="260"
              src="https://www.youtube.com/embed/T5KhzfBAbzg"
              title="Crop Farming in India"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
        <div className="project-cta-block">
          Join our community and take the next step towards smarter, more sustainable farming. Whether you're a farmer, agronomist, or policymaker, our platform is designed to help you succeed in today's dynamic agricultural landscape.
        </div>
      </section>

      {/* Button to toggle Feedback Dashboard */}
      <div style={{ textAlign: "center", margin: "40px 0" }}>
        <button
          onClick={() => setShowDashboard(!showDashboard)}
          style={{
            padding: "10px 20px",
            backgroundColor: "#4caf50",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          {showDashboard ? "Hide Feedback Dashboard" : "View Feedback Dashboard"}
        </button>
      </div>

      {/* Conditional rendering of Feedback Dashboard */}
      {showDashboard && <FeedbackDashboard />}

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <h2>Testimonials</h2>
        <div className="testimonials-list">
          {testimonials.map((t, idx) => (
            <div className="testimonial-card" key={idx}>
              <p className="testimonial-text">“{t.text}”</p>
              <span className="testimonial-name">{t.name}</span>
              <span className="testimonial-role">{t.role}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs Section */}
      <section className="faqs-section">
        <h2>FAQs</h2>
        <div className="faqs-list">
          {faqs.map((faq, idx) => (
            <div className={`faq-card${openFaq === idx ? " open" : ""}`} key={idx}>
              <div className="faq-question-row" onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                <span>{faq.q}</span>
                <span className="faq-toggle-icon">{openFaq === idx ? "\u25B2" : "\u25BC"}</span>
              </div>
              <div className="faq-answer">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
