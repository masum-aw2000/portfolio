import { useEffect, useState } from 'react';
import Card from "../card/Card";

const Portfolio = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch('/projects.json')
      .then(response => response.json())
      .then(data => setProjects(data))
      .catch(error => console.error('Error fetching projects:', error));
  }, []);

  return (
    <section id="portfolio">
      {projects.map((project, index) => (
        <Card
          key={index}
          cardTitle={project.cardTitle}
          cardDescription={project.cardDescription}
          imgURL={project.imgURL}
          link={project.link}
          tags={project.tags}
        />
      ))}
      </section>
  );
}

export default Portfolio;
