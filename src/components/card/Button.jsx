/* eslint-disable react/prop-types */


const Button = ({type, link, text}) => {
    return(
        <button className={type}><a href={link} target="_blank">{text}</a></button>
    )
}

export default Button;