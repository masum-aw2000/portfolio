/* eslint-disable react/prop-types */
//  components/navigation/Link.jsx

const Link = ({ name, destination, scrollToSection }) => {
    const handleClick = (e) => {
      e.preventDefault();
      scrollToSection(destination);
    };
  
    return (
      <div className="nav-link">
        <a href={destination} onClick={handleClick}>{name}</a>
      </div>
    );
  };
  
  export default Link;
  