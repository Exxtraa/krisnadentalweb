import React from 'react';
import './Doctors.css';

const Doctors = () => {
  const base = import.meta.env.BASE_URL;
  const doctors = [
    { name: 'Dr. Neha Mehta', role: 'Dental Surgeon', image: 'mam.jpg' },
    { name: 'Dr. Amit Mehta', role: 'Consultant Physician & Intensivist', image: 'sir.jpg' },
    { name: 'Dr. Shaleen', role: 'MDS - Conservative Dentistry and Endodontics', image: 'Dr. Shaleen.jpg' },
    { name: 'Dr. Gaurav Chouhan', role: 'Consultant Orthodontist', image: 'Dr. Gaurav Chouhan.jpg' },
  ];

  return (
    <section id="doctors" className="doctors-section">
      <div className="container">
        <div className="doctors-header fade-in">
          <h2 className="doctors-title">Meet the Dentists</h2>
          <p className="doctors-subtitle">
            Meet our experienced doctors who combine advanced dental techniques with a gentle, patient-first approach.
          </p>
        </div>

        <div className="doctors-grid">
          {doctors.map((doctor) => (
            <article className="doctor-card fade-in" key={doctor.name}>
              <div className="doctor-image-wrap">
                <img
                  src={`${base}${doctor.image}`}
                  alt={doctor.name}
                  className="doctor-image"
                />
              </div>
              <div className="doctor-content">
                <h3 className="doctor-name">{doctor.name}</h3>
                <p className="doctor-role">{doctor.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Doctors;
