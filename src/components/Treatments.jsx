import React from 'react';
import './Treatments.css';

const Treatments = () => {
  return (
    <section id="services" className="treatments-section">
      <div className="container relative-container">
        <div className="center-title-wrapper">
          <h2 className="center-title fade-in">Our Treatments</h2>
        </div>

        <div className="treatments-masonry">
          <div className="masonry-col">
            <div className="treatment-card treatment-preventive fade-in">
              <h3 className="treatment-title">Preventive Care</h3>
              <p className="treatment-desc">
                Regular check-ups, professional cleanings, and oral health guidance designed to keep your teeth and gums healthy. Prevention is the key to long-lasting smiles.
              </p>
              <button className="read-more-pill">See Details</button>
            </div>

            <div className="treatment-card treatment-cosmetic fade-in">
              <h3 className="treatment-title">Cosmetic Dentistry</h3>
              <p className="treatment-desc">
                From whitening to veneers, our cosmetic solutions are crafted to enhance your natural beauty and give you a confident, radiant smile.
              </p>
              <button className="read-more-pill">See Details</button>
            </div>
          </div>

          <div className="masonry-col col-offset-bottom">
            <div className="treatment-card treatment-orthodontics fade-in">
              <h3 className="treatment-title">Orthodontics</h3>
              <p className="treatment-desc">
                Comfortable aligners and modern braces tailored to all ages. We make it easier to achieve a perfectly aligned smile with advanced orthodontic care.
              </p>
              <button className="read-more-pill">See Details</button>
            </div>
          </div>

          <div className="masonry-col col-offset-top">
            <div className="treatment-card treatment-oral fade-in">
              <h3 className="treatment-title">Oral Surgery</h3>
              <p className="treatment-desc">
                Our specialists perform everything from simple extractions to advanced surgeries with precision and care, using modern techniques for lasting oral health and fast recovery.
              </p>
              <button className="read-more-pill">See Details</button>
            </div>
          </div>

          <div className="masonry-col">
            <div className="treatment-card treatment-pediatric fade-in">
              <h3 className="treatment-title">Pediatric Dentistry</h3>
              <p className="treatment-desc">
                Pediatric dentistry focuses on the oral health of infants, children, and teenagers, providing gentle, specialized dental care tailored to their growing smiles.
              </p>
              <button className="read-more-pill">See Details</button>
            </div>

            <div className="treatment-card treatment-implants fade-in">
              <h3 className="treatment-title">Implants &amp; Restorations</h3>
              <p className="treatment-desc">
                Using modern materials and digital planning, we restore missing or damaged teeth with natural-looking, durable results that improve both function and appearance.
              </p>
              <button className="read-more-pill">See Details</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Treatments;
