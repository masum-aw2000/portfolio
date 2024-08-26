import MenuOverlay from "../views/MenuOverlay";
import { useState, useEffect } from "react";
import $ from 'jquery';

const Hamburger = () => {

    const [isCollapsed, setIsCollapsed] = useState(true);
    const [showHamburger, setShowHamburger] = useState(false);

    useEffect(() => {
        function handleResize() {
            const width = window.innerWidth || screen.width;
            setShowHamburger(width < 1000);
        }

        // Initial check
        handleResize();

        // Listen to resize event
        window.addEventListener('resize', handleResize);

        // Cleanup on unmount
        return () => {
            window.removeEventListener('resize', handleResize);
        }
    }, []);

    function handleToggle() {
        if (isCollapsed) {
            $(".hamburger-content").slideDown(300); // jQuery slideDown for smooth transition
        } else {
            $(".hamburger-content").slideUp(300); // jQuery slideUp to hide smoothly
        }
        setIsCollapsed(!isCollapsed);

    }

    function closeOverlay() {
        $(".hamburger-content").slideUp(300, () => {
            setIsCollapsed(true); // Update state after the animation completes
        });
    }

    return (
        <div className={`hamburger-container ${showHamburger ? 'show' : 'hide'}`}>
            {isCollapsed && (
                <i onClick={handleToggle} className="fa-solid fa-bars"></i>
            )}
            <div className={`hamburger-content ${isCollapsed ? 'hide' : 'show'}`}>
                <MenuOverlay closeOverlay={closeOverlay} isCollapsed={isCollapsed} />
            </div>
        </div>
    );
}

export default Hamburger;
