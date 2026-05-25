import React, { useState } from 'react';
import { projects } from '../data/portfolioData';
import type { Project } from '../types';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={project.projectUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`project-card ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={project.imageUrl} alt={project.title} />
      <div className="project-info">
        <h3>{project.title}</h3>
        {!isHovered ? (
          <p className="short-desc">{project.shortDescription}</p>
        ) : (
          <p className="long-desc">{project.longDescription}</p>
        )}
      </div>
    </a>
  );
};

const Projects: React.FC = () => {
  return (
    <section id="projects" className="projects-section">
      <h2>Proiectele Mele</h2>
      <div className="projects-grid">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;