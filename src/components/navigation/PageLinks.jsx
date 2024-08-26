/* eslint-disable react/prop-types */
import Link from "./Link";

const PageLinks = ({ showItem, scrollToSection }) => {
  return (
    <div className={`nav-links ${showItem}`} id="local">
      {/* About Link */}
      <Link name="about" destination="/" scrollToSection={scrollToSection} />
      {/* Portfolio Link */}
      <Link name="portfolio" destination="/portfolio" scrollToSection={scrollToSection} />
      {/* Contact Link */}
      <Link name="contact" destination="/contact" scrollToSection={scrollToSection} />
    </div>
  );
};

export default PageLinks;
