/* eslint-disable react/prop-types */
import Link from "./Link";


const PageLinks = ({showItem}) => {

    // const handleCollapse = (isCollapsed) => {
    //     return isCollapsed ? 'collapsed-true' : 'collapsed-false';
    // }
    return(
    <div className={`nav-links ${showItem}`} id="local">
        {/* About Link */}
        <Link name="about" destination="/" className="nav-link" />
        {/* Portfolio Link */}
        <Link name="portfolio" destination="/portfolio" className="nav-link" />
        {/* Contact Link */}
        <Link name="contact" destination="/contact" className="nav-link" />
      </div>
    )
}

export default PageLinks;