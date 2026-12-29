/* eslint-disable react/prop-types */
// Last updated: 12/29/2026
const Socials = () => {
  return (
    <div className="flex items-center gap-3">
      <a
        href="https://github.com/masum-aw2000"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className="flex h-9 w-9 items-center justify-center rounded-full text-ink-muted transition-colors duration-200 hover:bg-primary/10 hover:text-primary"
      >
        <i className="fa-brands fa-github text-lg" />
      </a>
      <a
        href="https://www.linkedin.com/in/ma-sum-abdul-wadud-988972191/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="flex h-9 w-9 items-center justify-center rounded-full text-ink-muted transition-colors duration-200 hover:bg-primary/10 hover:text-primary"
      >
        <i className="fa-brands fa-linkedin text-lg" />
      </a>
    </div>
  );
};

export default Socials;