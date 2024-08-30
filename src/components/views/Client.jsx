/* eslint-disable react/prop-types */
// views/Client.jsx


const Client = ({name, logo}) => {
    return(
        <div className="client">
            <img src={logo} alt={name}/>
        </div>
    )
}

export default Client;