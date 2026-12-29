/* eslint-disable react/prop-types */
// Last updated: 12/29/2026
import PageLinks from "./PageLinks";
import Logo from "./Logo";
import Socials from "./Socials";
import Hamburger from "./Hamburger";

const Nav = ({ scrollToSection }) => {
  return (
    <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 md:px-10">
      <Logo />

      {/* Desktop links & socials */}
      <div className="hidden items-center gap-8 lg:flex">
        <PageLinks scrollToSection={scrollToSection} />
        <div className="h-4 w-px bg-ink/15" aria-hidden="true" />
        <Socials />
      </div>

      {/* Mobile menu trigger */}
      <div className="lg:hidden">
        <Hamburger scrollToSection={scrollToSection} />
      </div>
    </nav>
  );
};

export default Nav;