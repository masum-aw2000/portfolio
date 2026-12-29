/* eslint-disable react/prop-types */
// views/Client.jsx

const Client = ({ name, logo, alt, link }) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      title={name}
      aria-label={name || alt}
      className="group flex h-24 w-44 items-center justify-center rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
    >
      <img
        src={logo}
        alt={alt || name}
        className="max-h-full max-w-full object-contain opacity-75 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
      />
    </a>
  );
};

export default Client;