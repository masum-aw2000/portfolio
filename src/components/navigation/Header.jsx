/* eslint-disable react/prop-types */
import Nav from "./Nav";

const Header = ({ scrollToSection }) => {
  return (
    <header>
      {/* Forwarding the prop to Nav */}
      <Nav scrollToSection={scrollToSection} />
    </header>
  );
};

export default Header;