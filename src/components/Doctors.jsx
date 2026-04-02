import React from 'react';
import './Doctors.css';

const Doctors = () => {
  const base = import.meta.env.BASE_URL;

  return (
    <section id="doctors" className="doctors-section">
      <div className="container">
        <div className="doctors-header fade-in">
          <h2 className="doctors-title">Our Dentists</h2>
          <p className="doctors-subtitle">
            Meet our experienced doctors who combine advanced dental techniques with a gentle, patient-first approach.
          </p>
        </div>

        <div className="doctors-grid">
          <article className="doctor-card fade-in">
            <div className="doctor-image-wrap">
              <img src={`${base}mam.jpg`} alt="Lead dentist in clinic" className="doctor-image" />
            </div>
            <div className="doctor-content">
              <h3 className="doctor-name">Dr. Neha Mehta</h3>
              <p className="doctor-role">Cosmetic and Restorative Dentistry</p>
              <p className="doctor-description">
                Dr. Neha focuses on smile design, fillings, crowns, and full-mouth restoration plans. Every treatment is
                tailored for comfort, precision, and long-term oral health.
              </p>
            </div>
          </article>

          <article className="doctor-card fade-in">
            <div className="doctor-image-wrap">
              <img src={`${base}sir.jpg`} alt="Dentist" className="doctor-image" />
            </div>
            <div className="doctor-content">
              <h3 className="doctor-name">Dr. Amit Mehta</h3>
              <p className="doctor-role">Preventive and Family Dentistry</p>
              <p className="doctor-description">
                Dr. Amit provides preventive care, routine checkups, and family-focused treatment planning, helping patients
                of all ages maintain healthy teeth and confident smiles.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Doctors;