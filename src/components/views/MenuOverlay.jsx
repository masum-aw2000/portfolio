// views/MenuOverlay.jsx
import PageLinks from "../navigation/PageLinks";
import Socials from "../navigation/Socials";


const MenuOverlay = () => {
    return(
        <div className="overlay">
            <div className="overlay-content close">
                Close
            </div>
            <div className="overlay-content mobile-links">
                <PageLinks />
                <Socials />
            </div>
        </div>
    )
}

export default MenuOverlay;