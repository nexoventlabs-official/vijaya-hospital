import React from 'react';
import './About.css';

const About: React.FC = () => {
  return (
    <div className="about">
      <section className="section">
        <div className="container">
          <h1 className="section-title">About Vijaya Hospital</h1>
          
          <div className="about-content">
            <div className="about-text">
              <h2>Our Mission</h2>
              <p>At Vijaya Hospital, our mission is to provide exceptional healthcare services with compassion, integrity, and excellence. We are committed to improving the health and well-being of our community through advanced medical care and patient-centered service.</p>
              
              <h2>Our Vision</h2>
              <p>To be the leading healthcare provider recognized for clinical excellence, innovative treatments, and compassionate care that transforms lives.</p>
              
              <h2>Our Values</h2>
              <ul>
                <li><strong>Excellence:</strong> We strive for the highest standards in medical care and service delivery</li>
                <li><strong>Compassion:</strong> We treat every patient with dignity, respect, and empathy</li>
                <li><strong>Integrity:</strong> We maintain ethical practices and transparency in all our operations</li>
                <li><strong>Innovation:</strong> We embrace new technologies and methods to improve patient outcomes</li>
                <li><strong>Teamwork:</strong> We collaborate across disciplines to provide comprehensive care</li>
              </ul>
              
              <h2>Our History</h2>
              <p>Vijaya Hospital has been serving the community with dedication and excellence. Our journey began with a vision to provide accessible, quality healthcare to all. Over the years, we have grown into a multi-specialty hospital equipped with modern facilities and staffed by highly qualified medical professionals.</p>
              
              <h2>Accreditations & Certifications</h2>
              <p>We maintain the highest standards of healthcare quality and safety through various accreditations and certifications from recognized healthcare authorities.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
