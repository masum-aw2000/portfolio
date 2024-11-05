/*
Author: Ma'Sum Abdul-Wadud
Last Updated: 8/26/2024
Protected under Copyright.
Copright 2024.
*/

import './styles/index.css';
import { Router, Routes, Route } from 'react-router-dom';
import { useRef, useEffect } from 'react';
import Header from './components/navigation/Header';
import Hero from './components/pages/Hero';
import Resume from './components/resume/Resume';
import Clients from './components/pages/Clients';
import Portfolio from './components/pages/Portfolio';
import Contact from './components/pages/Contact';
import Footer from './components/views/Footer';

function App() {

  // Create refs for each section
  <Router>
    <Routes>
      <Route path='/resume' element={Resume}/>
    </Routes>
  </Router>
  const heroRef = useRef(null);
  const clientsRef = useRef(null);
  const portfolioRef = useRef(null);
  const contactRef = useRef(null);

  const sections = {
    "/": heroRef,
    "/clients": clientsRef,
    "/portfolio": portfolioRef,
    "/contact": contactRef
  };

  const scrollToSection = (path) => {
    const ref = sections[path];
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = [heroRef.current, clientsRef.current, portfolioRef.current, contactRef.current];
      sectionElements.forEach((section) => {
        if (section) {
          const sectionTop = section.getBoundingClientRect().top;
          const sectionVisible = sectionTop - window.innerHeight + 100;
          if (sectionVisible < 0) {
            section.classList.add("visible");
          } else {
            section.classList.remove("visible");
          }
        }
      });
    };
    // Initial check
    handleScroll();

    // Listen to scroll event
    window.addEventListener("scroll", handleScroll);

    // Cleanup on unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  return (
    <main>
      <div className='container'>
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
}

export default App;