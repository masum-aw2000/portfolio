/* eslint-disable react/prop-types */
const Socials = ({showItem}) => {
    return (
        <div className={`socials ${showItem}`}>
            <a href="https://github.com/masum-aw2000" target="_blank" rel="noopener nopreferrer"><i className="fa-brands fa-github"></i></a>
            <a href="https://www.linkedin.com/in/ma-sum-abdul-wadud-988972191/" target="_blank" rel="noopen nopreferrer"><i className="fa-brands fa-linkedin"></i></a>
        </div>
    )
}

export default Socials;