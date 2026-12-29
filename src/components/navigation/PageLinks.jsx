/* eslint-disable react/prop-types */
const PageLinks = ({ scrollToSection, onLinkClick }) => {
  const links = [
    { label: 'Home', hash: '#hero' },
    { label: 'Portfolio', hash: '#portfolio' },
    // { label: 'Clients', hash: '#clients' },
    { label: 'Contact', hash: '#contact' },
  ];

  const handleClick = (hash) => {
    scrollToSection(hash);
    if (onLinkClick) onLinkClick(); // Handy if you reuse this inside your mobile menu
  };

  return (
    <div className="flex flex-col items-center gap-2 lg:flex-row lg:gap-1">
      {links.map(({ label, hash }) => (
        <button
          key={hash}
          type="button"
          onClick={() => handleClick(hash)}
          className="cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium text-ink-muted transition-colors duration-200 hover:bg-primary/10 hover:text-primary active:scale-95"
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default PageLinks;