/*
Author: Ma'Sum Abdul-Wadud
Last Updated: 8/26/2024
Protected under Copyright.



Copright 2024.
*/

import './styles/index.css';
import { useRef } from 'react';
import Header from './components/navigation/Header';
import Hero from './components/pages/Hero';
import Portfolio from './components/pages/Portfolio';
import Contact from './components/pages/Contact';
import Footer from './components/views/Footer';

function App() {

  // Create refs for each section
  const heroRef = useRef(null);
  const portfolioRef = useRef(null);
  const contactRef = useRef(null);

  const sections = {
    "/": heroRef,
    "/portfolio": portfolioRef,
    "/contact": contactRef
  };

  const scrollToSection = (path) => {
    const ref = sections[path];
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
        <section id='contact' ref={contactRef}>
          <Contact />
        </section>
      </div>
      <Footer />
    </main>
  );
}

export default App;