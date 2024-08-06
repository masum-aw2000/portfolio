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
      <div className="socials">
        <a href="https://github.com/masum-aw2000" target="_blank" rel="noopener nopreferrer"><i className="fa-brands fa-github"></i></a>
        <a href="https://www.linkedin.com/in/ma-sum-abdul-wadud-988972191/" target="_blank" rel="noopen nopreferrer"><i className="fa-brands fa-linkedin"></i></a>
      </div>


    </nav>
  );
};
export default Nav;
