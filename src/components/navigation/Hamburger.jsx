/* eslint-disable react/prop-types */
// Last updated: 12/29/2026
import MenuOverlay from "../views/MenuOverlay";
import { useState } from "react";

const Hamburger = ({ scrollToSection }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeOverlay = () => setIsOpen(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={toggleMenu}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-ink transition-colors duration-200 hover:bg-primary/10 hover:text-primary"
      >
        <i className={`fa-solid ${isOpen ? "fa-xmark" : "fa-bars"} text-lg`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-12 z-50 w-64 origin-top-right rounded-2xl border border-ink/10 bg-surface p-5 shadow-lg transition-all duration-200">
          <MenuOverlay
            closeOverlay={closeOverlay}
            scrollToSection={scrollToSection}
          />
        </div>
      )}
    </div>
  );
};

export default Hamburger;