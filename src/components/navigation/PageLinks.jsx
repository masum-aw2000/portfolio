/* eslint-disable react/prop-types */
import Link from "./Link";

const PageLinks = ({ showItem, scrollToSection }) => {
  return (
    <ul className={`nav-links ${showItem}`} id="local">
      {/* Portfolio Link */}
      <Link name="portfolio" destination="/portfolio" scrollToSection={scrollToSection} />
      {/* Contact Link */}
      <Link name="contact" destination="/contact" scrollToSection={scrollToSection} />
    </ul>
  );
};

export default PageLinks;
