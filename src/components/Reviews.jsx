import React from 'react';
import './Reviews.css';

const reviewList = [
  {
    name: 'Ritika Sharma',
    treatment: 'Smile Correction',
    review:
      'The doctors explained every step clearly and made me feel comfortable throughout. My smile now looks natural and confident.',
    rating: '★★★★★'
  },
  {
    name: 'Aditya Verma',
    treatment: 'Root Canal + Crown',
    review:
      'Very clean setup, punctual staff, and pain-managed treatment. I appreciated the follow-up calls after my procedure.',
    rating: '★★★★★'
  },
  {
    name: 'Neha Joshi',
    treatment: 'Family Dental Checkups',
    review:
      'Booked appointments for my parents and kids together. The team handled everyone patiently and gave useful prevention tips.',
    rating: '★★★★★'
  }
];

const bottomReviewList = [
  {
    name: 'Kunal Arora',
    treatment: 'Dental Cleaning',
    review:
      'My appointment started on time and the cleaning was very smooth. The team also shared easy daily care tips that actually helped.',
    rating: '★★★★★'
  },
  {
    name: 'Sanya Malhotra',
    treatment: 'Teeth Whitening',
    review:
      'I saw visible improvement in one session. Staff was friendly, pricing was clear, and there were no hidden charges at all.',
    rating: '★★★★★'
  },
  {
    name: 'Mohit Jain',
    treatment: 'Implant Consultation',
    review:
      'Doctor explained all options in simple language and gave a step-by-step plan. The whole process felt very transparent and professional.',
    rating: '★★★★★'
  }
];

const Reviews = () => {
  const topRow = [...reviewList, ...reviewList];
  const bottomRowSeed = [...bottomReviewList];
  const bottomRow = [...bottomRowSeed, ...bottomRowSeed];

  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <div className="reviews-heading fade-in">
          <p className="reviews-kicker">PATIENT FEEDBACK</p>
          <h2>What Our Patients Say</h2>
        </div>

        <div className="reviews-marquee fade-in" aria-label="Patient reviews moving carousel">
          <div className="review-row review-row-top">
            <div className="review-track review-track-top">
              {topRow.map((item, index) => (
                <article key={`top-${item.name}-${index}`} className="review-card">
                  <p className="review-rating">{item.rating}</p>
                  <p className="review-text">"{item.review}"</p>
                  <h3>{item.name}</h3>
                  <p className="review-treatment">{item.treatment}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="review-row review-row-bottom">
            <div className="review-track review-track-bottom">
              {bottomRow.map((item, index) => (
                <article key={`bottom-${item.name}-${index}`} className="review-card">
                  <p className="review-rating">{item.rating}</p>
                  <p className="review-text">"{item.review}"</p>
                  <h3>{item.name}</h3>
                  <p className="review-treatment">{item.treatment}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
