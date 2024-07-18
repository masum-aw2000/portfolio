/* eslint-disable react/prop-types */
//  components/navigation/Link.jsx

const Link = ({name, destination}) => {
    return(
        <div className="nav-link"><a href={destination}>{name}</a></div>
    )
}

export default Link;