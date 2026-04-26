import React from 'react';
import './Services.css';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Cardiology',
      description: 'Comprehensive heart care including diagnosis, treatment, and prevention of cardiovascular diseases',
      icon: '❤️'
    },
    {
      title: 'Orthopedics',
      description: 'Expert care for bone, joint, and muscle conditions with advanced surgical and non-surgical treatments',
      icon: '🦴'
    },
    {
      title: 'Neurology',
      description: 'Specialized treatment for brain, spine, and nervous system disorders',
      icon: '🧠'
    },
    {
      title: 'Pediatrics',
      description: 'Dedicated healthcare services for infants, children, and adolescents',
      icon: '👶'
    },
    {
      title: 'Obstetrics & Gynecology',
      description: 'Complete women\'s health services including maternity care and gynecological treatments',
      icon: '👩‍⚕️'
    },
    {
      title: 'General Surgery',
      description: 'Advanced surgical procedures with minimally invasive techniques',
      icon: '🔬'
    },
    {
      title: 'Radiology',
      description: 'State-of-the-art imaging services including X-ray, CT, MRI, and ultrasound',
      icon: '📷'
    },
    {
      title: 'Laboratory Services',
      description: 'Comprehensive diagnostic testing with accurate and timely results',
      icon: '🧪'
    },
    {
      title: 'Emergency Care',
      description: '24/7 emergency services with immediate medical attention',
      icon: '🚑'
    },
    {
      title: 'Pharmacy',
      description: 'In-house pharmacy with a wide range of medications and healthcare products',
      icon: '💊'
    },
    {
      title: 'Physiotherapy',
      description: 'Rehabilitation services to restore movement and function',
      icon: '🏃'
    },
    {
      title: 'Dental Care',
      description: 'Complete dental services for oral health and cosmetic dentistry',
      icon: '🦷'
    }
  ];

  return (
    <div className="services">
      <section className="section">
        <div className="container">
          <h1 className="section-title">Our Medical Services</h1>
          <p style={{textAlign: 'center', marginBottom: '3rem', fontSize: '1.1rem'}}>
            We offer a comprehensive range of medical services to meet all your healthcare needs
          </p>
          
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
