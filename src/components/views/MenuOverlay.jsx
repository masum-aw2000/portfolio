import PageLinks from "../navigation/PageLinks";
import Socials from "../navigation/Socials";

// eslint-disable-next-line react/prop-types
const MenuOverlay = ({ closeOverlay, isCollapsed }) => {

    return (
        <div className={`overlay ${isCollapsed ? 'hide' : 'show'}`}>
            <div className="overlay-content close">
                <i className="fa-solid fa-x" onClick={closeOverlay}></i>
            </div>
            <div className="overlay-content mobile-links">
                <PageLinks />
                <Socials />
            </div>
        </div>
    );
};

export default MenuOverlay;
