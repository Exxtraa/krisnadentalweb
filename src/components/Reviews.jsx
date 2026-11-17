import React from 'react';
import { featuredReviews } from '../data/reviews';
import './Reviews.css';

const Reviews = () => {
  const topRowSeed = featuredReviews.slice(0, 3);
  const bottomRowSeed = featuredReviews.slice(3);
  const topRow = [...topRowSeed, ...topRowSeed];
  const bottomRow = [...bottomRowSeed, ...bottomRowSeed];

  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <div className="reviews-heading fade-in">
          <p className="reviews-kicker">PATIENT FEEDBACK</p>
          <h2>What Our Patients Say</h2>
        </div>

        <div className="reviews-marquee fade-in" aria-label="Patient reviews">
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
