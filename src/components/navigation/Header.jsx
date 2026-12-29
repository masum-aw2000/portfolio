/* eslint-disable react/prop-types */
// Last updated: 12/29/2026
import Nav from "./Nav";

const Header = ({ scrollToSection }) => {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-bg/85 backdrop-blur-md">
      {/* Forwarding the prop to Nav */}
      <Nav scrollToSection={scrollToSection} />
    </header>
  );
};

export default Header;