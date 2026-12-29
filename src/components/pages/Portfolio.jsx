// components/pages/Portfolio.jsx
// Last updated: 12/29/2026
import { useEffect, useState } from 'react';
import Card from '../card/Card';

const Portfolio = () => {
  const [projects, setProjects] = useState([]);

  // Fetch data from the projects.json file
  useEffect(() => {
    fetch('/projects.json')
      .then((response) => response.json())
      .then((data) => setProjects(data))
      .catch((error) => console.error('Error fetching projects:', error));
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div className="mb-12 text-center">
        <h2 className="font-heading text-4xl font-semibold tracking-tight text-ink md:text-5xl">
          Portfolio
        </h2>
        <p className="mt-4 text-lg text-ink-muted">
          Modern websites and web apps built for real organizations.
        </p>
      </div>

      {/* Iterate through the JSON file and render dynamically */}
      <div className="flex w-full flex-col gap-6">
        {projects.map((project, index) => (
          <Card
            key={project.cardTitle || index}
            cardTitle={project.cardTitle}
            cardDescription={project.cardDescription}
            goal={project.goal}
            deliverables={project.deliverables}
            imgURL={project.imgURL}
            link={project.link}
            tags={project.tags}
          />
        ))}
      </div>
    </div>
  );
};

export default Portfolio;