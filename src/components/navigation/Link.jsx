/* eslint-disable react/prop-types */
//  components/navigation/Link.jsx
// Last updated: 12/29/2026
const Link = ({ name, destination, scrollToSection, onLinkClick }) => {
  const handleClick = (e) => {
    e.preventDefault();
    scrollToSection(destination);
    if (onLinkClick) onLinkClick();
  };

  return (
    <li>
      <a
        href={destination}
        onClick={handleClick}
        className="inline-block rounded-full px-4 py-1.5 text-sm font-medium text-ink-muted transition-colors duration-200 hover:bg-primary/10 hover:text-primary active:scale-95"
      >
        {name}
      </a>
    </li>
  );
};

export default Link;