/* eslint-disable react/prop-types */


const Button = ({type, text}) => {
    return(
        <button className={type}>{text}</button>
    )
}

export default Button;