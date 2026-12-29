// src/components/pages/Clients.jsx
// Last updated: 12/29/2026

import Client from "../views/Client";
import { useState, useEffect } from "react";

const Clients = () => {
  const [clients, setClients] = useState([]);

  // Fetch data from clients.json
  useEffect(() => {
    fetch("/clients.json")
      .then((response) => response.json())
      .then((data) => setClients(data))
      .catch((error) => console.error("Error fetching clients:", error));
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div className="mb-10 text-center">
        <h2 className="font-heading text-4xl font-semibold tracking-tight text-ink md:text-5xl">
          Clients
        </h2>
        <p className="mt-4 text-lg text-ink-muted">
          See who I&apos;ve worked with.
        </p>
      </div>

      {/* Iterate through clients.json and render dynamically */}
      <div className="flex w-full flex-wrap items-center justify-center gap-6 md:gap-8">
        {clients.map((client, index) => (
          <Client
            key={client.name || index}
            name={client.name}
            logo={client.logo}
            alt={client.alt}
            link={client.link}
          />
        ))}
      </div>
    </div>
  );
};

export default Clients;