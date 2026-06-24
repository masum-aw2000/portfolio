/*
Author: Ma'Sum Abdul-Wadud
Last Updated: 8/26/2024
Protected under Copyright.
Copright 2024.
*/

import './styles/index.css';
import { useRef, useEffect } from 'react';
import Header from './components/navigation/Header';
import Hero from './components/pages/Hero';
import Clients from './components/pages/Clients';
import Portfolio from './components/pages/Portfolio';
import Contact from './components/pages/Contact';
import Footer from './components/views/Footer';

const App = () => {
  // Create refs for each section
  const heroRef = useRef(null);
  const portfolioRef = useRef(null);
  const clientsRef = useRef(null);
  const contactRef = useRef(null);

  // Smooth scroll handler when clicking nav links
  const scrollToSection = (hash) => {
    const sections = {
      '#hero': heroRef,
      '#portfolio': portfolioRef,
      '#clients': clientsRef,
      '#contact': contactRef,
    };

    const targetRef = sections[hash];
    if (targetRef && targetRef.current) {
      targetRef.current.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', hash);
    }
  };

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px', // Full viewport checking
      threshold: 0.1,    // Triggers easily when 10% is visible
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        const hash = `#${entry.target.id}`;

        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (window.location.hash !== hash) {
            window.history.replaceState(null, '', hash);
          }
        } else {
          entry.target.classList.remove('visible');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const targets = [heroRef.current, portfolioRef.current, clientsRef.current, contactRef.current];
    targets.forEach((target) => {
      if (target) observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <div className='container'>
        {/* Pass the handler down to Header */}
        <Header scrollToSection={scrollToSection} />
        
        <section id='hero' ref={heroRef}>
          <Hero />
        </section>
        <section id='portfolio' ref={portfolioRef}>
          <Portfolio />
        </section>
        <section id='clients' ref={clientsRef}>
          <Clients />
        </section>
        <section id='contact' ref={contactRef}>
          <Contact />
        </section>
      </div>
      <Footer />
    </main>
  );
};

export default App;