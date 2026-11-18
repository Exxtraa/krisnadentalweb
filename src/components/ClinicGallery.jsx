import React from 'react';
import './ClinicGallery.css';

const clinicGallery = [
  {
    image: 'clinic-gallery-01.jpg',
    alt: 'Dentist treating a patient in the clinic',
    caption: 'Dental care'
  },
  {
    image: 'clinic-gallery-02.jpg',
    alt: 'Dental chair and equipment in the clinic',
    caption: 'Treatment room'
  },
  {
    image: 'clinic-gallery-03.jpg',
    alt: 'Dental chair and equipment in a clinic room',
    caption: 'Treatment room'
  },
  {
    image: 'clinic-gallery-04.jpg',
    alt: 'Waiting area at the clinic',
    caption: 'Waiting area'
  },
  {
    image: 'clinic-gallery-05.jpg',
    alt: 'Dental equipment at the clinic',
    caption: 'Clinic equipment'
  },
  {
    image: 'clinic-gallery-06.jpg',
    alt: 'Dentist providing care to a patient',
    caption: 'Patient care'
  }
];

const ClinicGallery = () => {
  const base = import.meta.env.BASE_URL;

  return (
    <section className="clinic-gallery-section">
      <div className="container">
        <p className="clinic-gallery-tag">Clinic Gallery</p>
        <h2 className="clinic-gallery-title">A Look Inside Our Clinic</h2>
        <div className="clinic-gallery-grid">
          {clinicGallery.map((item) => (
            <figure className="clinic-gallery-card fade-in" key={item.image}>
              <img
                src={`${base}${item.image}`}
                alt={item.alt}
                loading="lazy"
              />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClinicGallery;
