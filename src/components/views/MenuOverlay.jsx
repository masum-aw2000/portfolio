// src/components/views/MenuOverlay.jsx
/* eslint-disable react/prop-types */
// Last updated: 12/29/2026
import PageLinks from "../navigation/PageLinks";
import Socials from "../navigation/Socials";

const MenuOverlay = ({ closeOverlay, scrollToSection }) => {
  return (
    <div className="flex flex-col items-center gap-4">
      <PageLinks scrollToSection={scrollToSection} onLinkClick={closeOverlay} />
      <div className="h-px w-full bg-ink/10" aria-hidden="true" />
      <Socials />
    </div>
  );
};

export default MenuOverlay;