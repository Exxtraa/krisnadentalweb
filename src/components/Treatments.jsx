import React, { useState } from 'react';
import './Treatments.css';

const Treatments = () => {
  const [openCard, setOpenCard] = useState(null);

  const treatments = [
    {
      id: 'preventive',
      title: 'Preventive Care',
      description: 'Regular check-ups, professional cleanings, and oral health guidance designed to keep your teeth and gums healthy. Prevention is the key to long-lasting smiles.',
      className: 'treatment-preventive'
    },
    {
      id: 'cosmetic',
      title: 'Cosmetic Dentistry',
      description: 'From whitening to veneers, our cosmetic solutions are crafted to enhance your natural beauty and give you a confident, radiant smile.',
      className: 'treatment-cosmetic'
    },
    {
      id: 'orthodontics',
      title: 'Orthodontics',
      description: 'Comfortable aligners and modern braces tailored to all ages. We make it easier to achieve a perfectly aligned smile with advanced orthodontic care.',
      className: 'treatment-orthodontics'
    },
    {
      id: 'oral',
      title: 'Oral Surgery',
      description: 'Our specialists perform everything from simple extractions to advanced surgeries with precision and care, using modern techniques for lasting oral health and fast recovery.',
      className: 'treatment-oral'
    },
    {
      id: 'pediatric',
      title: 'Pediatric Dentistry',
      description: 'Pediatric dentistry focuses on the oral health of infants, children, and teenagers, providing gentle, specialized dental care tailored to their growing smiles.',
      className: 'treatment-pediatric'
    },
    {
      id: 'implants',
      title: 'Implants & Restorations',
      description: 'Using modern materials and digital planning, we restore missing or damaged teeth with natural-looking, durable results that improve both function and appearance.',
      className: 'treatment-implants'
    }
  ];

  const toggleDetails = (id) => {
    setOpenCard((current) => (current === id ? null : id));
  };

  const renderCard = (treatment) => (
    <div
      className={`treatment-card ${treatment.className} fade-in ${openCard === treatment.id ? 'details-open' : ''}`}
      key={treatment.id}
    >
      <h3 className="treatment-title">{treatment.title}</h3>
      <div className="treatment-details">
        <p className="treatment-desc">{treatment.description}</p>
      </div>
      <button
        type="button"
        className="read-more-pill"
        aria-expanded={openCard === treatment.id}
        onClick={() => toggleDetails(treatment.id)}
      >
        {openCard === treatment.id ? 'Hide Details' : 'See Details'}
      </button>
    </div>
  );

  return (
    <section id="services" className="treatments-section">
      <div className="container relative-container">
        <div className="center-title-wrapper">
          <h2 className="center-title fade-in">Our Treatments</h2>
        </div>

        <div className="treatments-masonry">
          <div className="masonry-col">
            {renderCard(treatments[0])}
            {renderCard(treatments[1])}
          </div>

          <div className="masonry-col col-offset-bottom">
            {renderCard(treatments[2])}
          </div>

          <div className="masonry-col col-offset-top">
            {renderCard(treatments[3])}
          </div>

          <div className="masonry-col">
            {renderCard(treatments[4])}
            {renderCard(treatments[5])}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Treatments;
