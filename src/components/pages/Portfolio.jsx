import { useEffect, useState } from 'react';
import Card from "../card/Card";

const Portfolio = () => {
  const [projects, setProjects] = useState([]);

  // fetch data from the projects.json file
  useEffect(() => {
    fetch('/projects.json')
      .then(response => response.json())
      .then(data => setProjects(data))
      .catch(error => console.error('Error fetching projects:', error));
  }, []);

  return (
    <>
      <h1>Portfolio</h1>
      <p className='text subheading'>Take a look at my work.</p>
    {/* iterate through the JSON file and render dynamically */}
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
      </>
  );
}

export default Portfolio;
