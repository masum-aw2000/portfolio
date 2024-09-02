// src/components/pages/Clients.jsx

import Client from "../views/Client";
import { useState, useEffect } from "react";

const Clients = () => {

    const [clients, setClients] = useState([]);

    // fetch data from clients.json
    useEffect(() => {
        fetch('/clients.json')
            .then(response => response.json())
            .then(data => setClients(data))
            .catch(error => console.error('Error fetching projects:', error));
    }, []);

    return (
        <>
            <h1>Clients</h1>
            <p className="text subheading">See who I&apos;ve worked with.</p>
            {/* iteratre through clients.json and render dynamically*/}
            <div className="clients-container">
                {clients.map((client, index) => (
                    <Client
                        key={index}
                        name={client.name}
                        logo={client.logo}
                        alt={client.alt}
                        link={client.link}
                    />
                ))}
            </div>

        </>
    )
}

export default Clients;