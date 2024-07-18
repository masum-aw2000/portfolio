import Link from "./Link";


const Nav = () => {
    return (
        <nav>
            {/* About Link */}
            <Link
                name="about"
                destination="#"
                className="nav-link"
            />

            {/* Portfolio Link */}
            <Link
                name="portfolio"
                destination="#"
                className="nav-link"
            />

            {/* Contact Link */}

            <Link
                name="contact"
                destination="#"
                className="nav-link"
            />
        </nav>
    )
}
export default Nav;