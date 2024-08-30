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
            <h2>Clients</h2>
            {/* iteratre through clients.json and render dynamically*/}
            {clients.map((client, index) => (
                <Client
                    key={index}
                    name={client.name}
                    logo={client.logo}
                />
            ))}
        </>
    )
}

export default Clients;