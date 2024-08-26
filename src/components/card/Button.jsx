/* eslint-disable react/prop-types */


const Button = ({ type, link, text }) => {
    return (
            <a className='btn-container' href={link} target="_blank">
                <div className={type}>{text}</div>
                <i className="fa-solid fa-arrow-right"></i>
            </a>

    )
}

export default Button; 