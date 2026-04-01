import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Results from './components/Results';
import Treatments from './components/Treatments';
import Doctors from './components/Doctors';
import Journey from './components/Journey';
import Services from './components/Services';
import BookingWidget from './components/BookingWidget';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll('.fade-in');
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.8) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }
      });
    };
    
    // Set initial state
    document.querySelectorAll('.fade-in').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    });

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger once on mount

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Header />
      <Hero />
      <Results />
      <Treatments />
      <Doctors />
      <Journey />
      <Services />
      <BookingWidget />
      <Footer />
    </>
  );
}

export default App;
