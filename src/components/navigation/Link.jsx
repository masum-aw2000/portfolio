/* eslint-disable react/prop-types */
//  components/navigation/Link.jsx

const Link = ({ name, destination, scrollToSection }) => {
    const handleClick = (e) => {
      e.preventDefault();
      scrollToSection(destination);
    };
  
    return (
      <li className="nav-link" onClick={handleClick}>
        <a href={destination} >{name}</a>
      </li>
    );
  };
  
  export default Link;
  