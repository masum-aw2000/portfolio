/* eslint-disable react/prop-types */
import PageLinks from "./PageLinks";
import Logo from "./Logo";
import Socials from "./Socials";
import Hamburger from "./Hamburger";
import { useState, useEffect } from "react";

const Nav = ({scrollToSection}) => {
  const [showLinks, setShowLinks] = useState(true);

  useEffect(() => {
    function handleResize() {
      const width = window.innerWidth || screen.width;
      setShowLinks(width >= 1000);
    }

    // Initial check
    handleResize();

    // Listen to resize event
    window.addEventListener('resize', handleResize);

    // Cleanup on unmount
    return () => {
      window.removeEventListener('resize', handleResize);
    }
  }, []);

  return (
    <nav>
      <Logo />
      <PageLinks showItem={showLinks ? 'show' : 'hide'} scrollToSection={scrollToSection} />
      <Socials showItem={showLinks ? 'show' : 'hide'}/>
      <Hamburger />
    </nav>
  );
};

export default Nav;
