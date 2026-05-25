import React from 'react';
import { personalInfo } from '../data/portfolioData';

const Hero: React.FC = () => {
  const handleScrollDown = () => {
    const projectsSection = document.getElementById('projects');
    projectsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <img
          src={personalInfo.profileImage}
          alt={personalInfo.name}
          className="profile-photo"
        />
        <div className="hero-text">
          <h1>{personalInfo.name}</h1>
          <h2>{personalInfo.title}</h2>
          <p>{personalInfo.description}</p>
          <button className="cta-button" onClick={handleScrollDown}>
            Vezi Proiectele Mele ↓
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;