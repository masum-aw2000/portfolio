/* eslint-disable react/prop-types */
// src/components/Header.jsx

import Nav from "./Nav";

const Header = ({scrollToSection}) => {
    return (
        <header>
            <Nav scrollToSection={scrollToSection}/>
        </header>
        
    )
}

export default Header;