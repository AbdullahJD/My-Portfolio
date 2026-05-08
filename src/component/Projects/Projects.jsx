import React from 'react';
import './Projects.css';
import { PROJECTS } from "../../utils/data";

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>

      <div className="projects-container">
        {PROJECTS.map((project) => (
          <div className="project-card" key={project.id}>
            
            {/* الصورة */}
            <img
              src={project.image}
              alt={project.title}
              className="project-img"
            />

            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <a
              className="project-btn"
              href={project.link}
              target="_blank"
              rel="noreferrer"
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;