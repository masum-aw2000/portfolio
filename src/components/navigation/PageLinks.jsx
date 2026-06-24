/* eslint-disable react/prop-types */
const PageLinks = ({ showItem, scrollToSection }) => {
  return (
    <div className={`page-links ${showItem}`}>
      <button onClick={() => scrollToSection('#hero')}>Home</button>
      <button onClick={() => scrollToSection('#portfolio')}>Portfolio</button>
      <button onClick={() => scrollToSection('#clients')}>Clients</button>
      <button onClick={() => scrollToSection('#contact')}>Contact</button>
    </div>
  );
};

export default PageLinks;