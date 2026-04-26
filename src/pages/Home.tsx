import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>Welcome to Vijaya Hospital</h1>
          <p>Your trusted partner in healthcare, providing world-class medical services with compassion and excellence</p>
          <Link to="/contact" className="btn">Book an Appointment</Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">🏥</div>
              <h3>Advanced Facilities</h3>
              <p>State-of-the-art medical equipment and modern infrastructure for accurate diagnosis and treatment</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👨‍⚕️</div>
              <h3>Expert Doctors</h3>
              <p>Highly qualified and experienced medical professionals dedicated to your health</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚑</div>
              <h3>24/7 Emergency</h3>
              <p>Round-the-clock emergency services with immediate medical attention</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💊</div>
              <h3>Comprehensive Care</h3>
              <p>Complete range of medical services from diagnosis to treatment and recovery</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <h2 className="section-title">Need Medical Assistance?</h2>
          <p style={{marginBottom: '2rem', fontSize: '1.1rem'}}>Our team is ready to help you 24/7</p>
          <Link to="/contact" className="btn btn-secondary">Contact Us Now</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
