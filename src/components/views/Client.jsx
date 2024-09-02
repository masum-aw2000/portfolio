/* eslint-disable react/prop-types */
// views/Client.jsx

const Client = ({ name, logo, alt, link }) => {
    return (
        <a href={link} target="_blank">
            <div className="client">
                <img className="client-logo" src={logo} name={name} alt={alt} />
            </div>
        </a>

    )
}

export default Client;