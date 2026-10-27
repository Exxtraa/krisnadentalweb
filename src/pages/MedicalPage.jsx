import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './MedicalPage.css';

const clinicPhone = '+918384016898';

const medicalServices = [
  {
    title: 'Fever & Common Infections',
    description: 'Assessment of fever and common infections, with investigations when needed.'
  },
  {
    title: 'Diabetes, BP & Thyroid Care',
    description: 'Treatment review, monitoring and ongoing follow-up.'
  },
  {
    title: 'Cough & Breathing Problems',
    description: 'Assessment of respiratory symptoms and asthma/COPD follow-up.'
  },
  {
    title: 'Digestive & General Medical Concerns',
    description: 'Assessment of digestive symptoms, fatigue and other general medical complaints.'
  },
  {
    title: 'Senior Citizen Care',
    description: 'Review of chronic conditions, medicines and everyday health concerns.'
  },
  {
    title: 'Post-Hospital Follow-Up',
    description: 'Medication review and recovery planning after hospital discharge.'
  }
];

const clinicGallery = [
  { image: '6.jpg', alt: 'Dental treatment room at the clinic', caption: 'Treatment room' },
  { image: '4.jpg', alt: 'Dentist consulting with a patient at the clinic', caption: 'Patient consultation' },
  { image: '11.jpg', alt: 'Dental care being provided at the clinic', caption: 'Dental care' }
];

const demoReviewPlaceholders = [
  'Demo placeholder: replace with a verified patient review.',
  'Demo placeholder: add approved patient feedback here.',
  'Demo placeholder: add a verified review before publishing.'
];

const MedicalPage = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl) {
      return;
    }

    const revealElements = pageEl.querySelectorAll('.anim-fade-up');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main ref={pageRef} className="medical-page">
      <section className="medical-hero">
        <div className="container medical-hero-grid">
          <div className="medical-hero-content">
            <p className="medical-hero-kicker">Krishna Medical Services</p>
            <h1 className="anim-fade-up">Trusted Care for Your Complete Family Health</h1>
            <p className="medical-hero-lead anim-fade-up">
              Medical consultations for common illnesses and ongoing health concerns in Jagatpura,
              Jaipur. Contact the clinic to confirm appointment availability and details.
            </p>
            <div className="medical-hero-actions anim-fade-up">
              <Link to={{ pathname: '/', hash: '#book-now' }} className="btn-primary">
                Book Consultation
              </Link>
              <a href="#facilities" className="btn-outline">Explore Services</a>
            </div>
          </div>

          <div className="medical-hero-image-wrap anim-fade-up">
            <img
              src="https://pplx-res.cloudinary.com/image/upload/pplx_search_images/9369b87511b041ba40ea1c8ea49ba3dad39d4090.jpg"
              alt="Doctor consulting with a patient"
              className="medical-hero-image"
            />
          </div>
        </div>
      </section>

      <section className="medical-consultation">
        <div className="container medical-consultation-grid">
          <div className="medical-consultation-content">
            <p className="medical-section-tag">Physician Consultation</p>
            <h2 className="medical-section-title anim-fade-up">
              Physician Consultation in Jagatpura, Jaipur
            </h2>
            <h3 className="medical-doctor-name anim-fade-up">Dr Amit Mehta</h3>
            <p className="medical-doctor-role anim-fade-up">Consultant Physician &amp; Intensivist</p>
            <p className="medical-section-desc anim-fade-up">
              Consultation for common illnesses, chronic medical conditions and follow-up after
              hospital discharge, with clear explanations and a personalized care plan.
            </p>

            <div className="medical-consultation-actions anim-fade-up">
              <Link to={{ pathname: '/', hash: '#book-now' }} className="btn-primary">
                Book Appointment
              </Link>
              <a href={`tel:${clinicPhone}`} className="btn-outline">Call Clinic</a>
            </div>

            <div className="medical-hours anim-fade-up">
              <div className="medical-hours-card">
                <span>Clinic Opening Hours</span>
                <strong>8:00 AM – 9:00 PM</strong>
              </div>
              <div className="medical-hours-card">
                <span>Dr Amit Mehta OPD Hours</span>
                <strong>Morning: 8:00 AM – 9:00 AM</strong>
                <strong>Evening: 5:00 PM – 8:00 PM</strong>
              </div>
            </div>
          </div>

          <div className="medical-consultation-image-wrap anim-fade-up">
            <img
              src={`${import.meta.env.BASE_URL}sir.jpg`}
              alt="Dr Amit Mehta, Consultant Physician and Intensivist"
              className="medical-consultation-image"
            />
          </div>
        </div>
      </section>

      <section id="facilities" className="medical-facilities">
        <div className="container">
          <p className="medical-section-tag">Consultation Services</p>
          <h2 className="medical-section-title anim-fade-up">Medical Consultations &amp; Services</h2>
          <div className="medical-facility-grid">
            {medicalServices.map((service, index) => (
              <article key={service.title} className="medical-facility-card anim-fade-up">
                <span className="medical-service-number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="medical-gallery">
        <div className="container">
          <p className="medical-section-tag">Clinic Gallery</p>
          <h2 className="medical-section-title anim-fade-up">A Look Inside Our Clinic</h2>
          <div className="medical-gallery-grid">
            {clinicGallery.map((item) => (
              <figure key={item.image} className="medical-gallery-item anim-fade-up">
                <img
                  src={`${import.meta.env.BASE_URL}${item.image}`}
                  alt={item.alt}
                  loading="lazy"
                />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="home-service" className="medical-home-service">
        <div className="container medical-homecare-preview">
          <div>
            <p className="medical-section-tag">Home Care Service</p>
            <h2 className="medical-section-title anim-fade-up">Explore Homecare Services</h2>
            <p className="medical-section-desc anim-fade-up">
              Call the clinic to confirm current homecare services, coverage, timings, charges and
              booking arrangements. Availability may vary.
            </p>
          </div>
          <a href={`tel:${clinicPhone}`} className="btn-primary medical-homecare-call anim-fade-up">
            Call Clinic to Confirm
          </a>
        </div>
      </section>

      <section className="medical-reviews">
        <div className="container">
          <p className="medical-section-tag">Patient Reviews</p>
          <h2 className="medical-section-title anim-fade-up">Patient Experiences</h2>
          <p className="medical-section-desc anim-fade-up">
            Demo placeholders only. Replace these with verified, approved patient reviews before
            publishing.
          </p>
          <div className="medical-reviews-grid">
            {demoReviewPlaceholders.map((review, index) => (
              <article className="medical-review-card anim-fade-up" key={review}>
                <span className="medical-review-label">Demo {index + 1}</span>
                <p>{review}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default MedicalPage;
