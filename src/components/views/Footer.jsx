// src/components/views/Footer.jsx


const Footer = () => {

    function getYear(){
        const newDate = new Date;
        const year = newDate.getFullYear();
        return year;
    }

    return (
        <footer>
            <p className="text">&copy; Mas Devs {getYear()}</p>
        </footer>
    )
}


export default Footer;