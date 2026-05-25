import React from 'react';

const CVSection: React.FC = () => {
  return (
    <div className="cv-download-section">
      <h3>Uita-te la CV-ul meu!</h3>
      <p>Gasesti mai multe despre mine în CV daca vrei sa lucram impreuna.</p>
      <a href="/cv.pdf" download="CV.pdf" className="download-button">
         Descarcă CV
      </a>
    </div>
  );
};

export default CVSection;