import Link from "./Link";

const Nav = () => {
  return (
    <nav>
    <div className="logo"><img src="/img/logo.svg"></img></div>
      <div className="nav-links" id="local">
        {/* About Link */}
        <Link name="about" destination="/" className="nav-link" />

        {/* Portfolio Link */}
        <Link name="portfolio" destination="/portfolio" className="nav-link" />

        {/* Contact Link */}

        <Link name="contact" destination="/contact" className="nav-link" />

      </div>
        
    </nav>
  );
};
export default Nav;
