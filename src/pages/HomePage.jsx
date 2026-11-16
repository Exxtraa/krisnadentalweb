import React from 'react';
import Hero from '../components/Hero';
import Results from '../components/Results';
import Treatments from '../components/Treatments';
import Doctors from '../components/Doctors';
import Reviews from '../components/Reviews';
import Journey from '../components/Journey';
import ClinicGallery from '../components/ClinicGallery';
import Services from '../components/Services';
import BookingWidget from '../components/BookingWidget';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Results />
      <Treatments />
      <Doctors />
      <Reviews />
      <Journey />
      <ClinicGallery />
      <Services />
      <BookingWidget />
    </>
  );
};

export default HomePage;
