import React from 'react';
import './Doctors.css';

const Doctors: React.FC = () => {
  const doctors = [
    {
      name: 'Dr. Rajesh Kumar',
      specialty: 'Cardiologist',
      qualification: 'MBBS, MD, DM (Cardiology)',
      experience: '15+ years'
    },
    {
      name: 'Dr. Priya Sharma',
      specialty: 'Gynecologist',
      qualification: 'MBBS, MS (OBG)',
      experience: '12+ years'
    },
    {
      name: 'Dr. Arun Patel',
      specialty: 'Orthopedic Surgeon',
      qualification: 'MBBS, MS (Orthopedics)',
      experience: '18+ years'
    },
    {
      name: 'Dr. Meera Reddy',
      specialty: 'Pediatrician',
      qualification: 'MBBS, MD (Pediatrics)',
      experience: '10+ years'
    },
    {
      name: 'Dr. Suresh Iyer',
      specialty: 'Neurologist',
      qualification: 'MBBS, MD, DM (Neurology)',
      experience: '14+ years'
    },
    {
      name: 'Dr. Kavita Singh',
      specialty: 'General Surgeon',
      qualification: 'MBBS, MS (Surgery)',
      experience: '16+ years'
    }
  ];

  return (
    <div className="doctors">
      <section className="section">
        <div className="container">
          <h1 className="section-title">Our Expert Doctors</h1>
          <p style={{textAlign: 'center', marginBottom: '3rem', fontSize: '1.1rem'}}>
            Meet our team of highly qualified and experienced medical professionals
          </p>
          
          <div className="doctors-grid">
            {doctors.map((doctor, index) => (
              <div key={index} className="doctor-card">
                <div className="doctor-avatar">👨‍⚕️</div>
                <h3>{doctor.name}</h3>
                <p className="specialty">{doctor.specialty}</p>
                <p className="qualification">{doctor.qualification}</p>
                <p className="experience">Experience: {doctor.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Doctors;
