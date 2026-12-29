/*
Author: Ma'Sum Abdul-Wadud
Last Updated: 12/29/2026
Protected under Copyright.
Copyright 2026.
*/

import './styles/index.css';
import { useRef, useEffect } from 'react';
import Header from './components/navigation/Header';
import Hero from './components/pages/Hero';
// import Clients from './components/pages/Clients';
import Skills from './components/pages/Skills';
import Portfolio from './components/pages/Portfolio';
import Contact from './components/pages/Contact';
import Footer from './components/views/Footer';

const App = () => {
  const heroRef = useRef(null);
  const portfolioRef = useRef(null);
  const clientsRef = useRef(null);
  const skillsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (hash) => {
    const sections = {
      '#hero': heroRef,
      '#portfolio': portfolioRef,
      '#clients': clientsRef,
      '#skills': skillsRef,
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
      rootMargin: '0px',
      threshold: 0.1,
    };

    const observerCallback = (entries) => {
      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 50;

      if (isAtBottom) {
        if (window.location.hash !== '#contact') {
          window.history.replaceState(null, '', '#contact');
        }
        if (contactRef.current) contactRef.current.classList.add('visible');
        return;
      }

      entries.forEach((entry) => {
        const hash = `#${entry.target.id}`;

        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (window.location.hash !== hash) {
            window.history.replaceState(null, '', hash);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const targets = [
      heroRef.current,
      portfolioRef.current,
      clientsRef.current,
      skillsRef.current,
      contactRef.current,
    ];

    targets.forEach((target) => {
      if (target) observer.observe(target);
    });

    const handleScrollBottomCheck = () => {
      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 50;
      if (isAtBottom && window.location.hash !== '#contact') {
        window.history.replaceState(null, '', '#contact');
      }
    };

    window.addEventListener('scroll', handleScrollBottomCheck);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBottomCheck);
    };
  }, []);

  return (
    <div className="min-h-screen bg-bg text-ink selection:bg-primary/20 selection:text-ink">
      <Header scrollToSection={scrollToSection} />

      <main className="mx-auto max-w-5xl px-6 md:px-10">
        <div className="space-y-24 py-12 md:space-y-32 md:py-20">
          <section id="hero" ref={heroRef} className="scroll-mt-24">
            <Hero />
          </section>

          <section id="portfolio" ref={portfolioRef} className="scroll-mt-24">
            <Portfolio />
          </section>

          <section id="skills" ref={skillsRef} className="scroll-mt-24">
            <Skills />
          </section>

          <section id="contact" ref={contactRef} className="scroll-mt-24">
            <Contact />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;