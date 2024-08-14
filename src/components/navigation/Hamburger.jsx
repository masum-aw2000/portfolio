/* eslint-disable react/prop-types */
import PageLinks from "./PageLinks";
import Socials from "./Socials";
import { useState, useEffect } from "react";

// Show the hamburger icon at appropriate widths (<1000px), hide at higher widths
// When hamburger icon is clicked, toggle containing content 

const Hamburger = () => {

    const [isCollapsed, setIsCollapsed] = useState(true);
    const [showHamburger, setShowHamburger] = useState(false);

    useEffect(() => {

        function handleResize() {
            const width = window.innerWidth || screen.width;
            if (width < 1000){
                setShowHamburger(true);
            }else{
                setShowHamburger(false);
            }
        }

        // initial check
        handleResize();

        // listen to resize event
        window.addEventListener('resize', handleResize);

        // cleanup on unmount
        return () => {
            window.removeEventListener('resize', handleResize);
        }
    }, []);

    function handleToggle() {
        setIsCollapsed(!isCollapsed);
    }


    return (
        <div className={`hamburger-container ${showHamburger ? 'show' : 'hide'}`}>
            <i  onClick={handleToggle} className="fa-solid fa-bars"></i>
            <div className={`hamburger-content ${isCollapsed ? 'hide' : 'show'}`}>
                <PageLinks />
                <Socials />
            </div>
        </div>
    )
}
export default Hamburger;