// components/card/Button.jsx
// Last updated: 12/29/2026
/* eslint-disable react/prop-types */

/**
 * Button component
 * Renders a styled button that links to an external URL.
 * The button includes an icon and text, with hover and active effects.
 */
const Button = ({ link, text }) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group/btn inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-primary-hover hover:shadow active:scale-95"
    >
      <span>{text}</span>
      <i className="fa-solid fa-arrow-right text-xs transition-transform duration-200 group-hover/btn:translate-x-1" />
    </a>
  );
};

export default Button;