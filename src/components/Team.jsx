import React, { forwardRef } from 'react';

const Team = forwardRef((props, ref) => {
  return (
    <section id="equipe" className="team" ref={ref}>
      <div className="section-header">
        <h2>Notre équipe</h2>
        <p>Des experts passionnés à votre service</p>
      </div>
      <div className="team-grid">
        <div className="team-member">
          <div className="member-photo">
            <div className="photo-placeholder"></div>
          </div>
          <h3>Marie Dubois</h3>
          <p className="member-role">Directrice Stratégie</p>
          <p className="member-desc">15 ans d'expérience en conseil stratégique</p>
        </div>
        <div className="team-member">
          <div className="member-photo">
            <div className="photo-placeholder"></div>
          </div>
          <h3>Thomas Martin</h3>
          <p className="member-role">Expert Finance</p>
          <p className="member-desc">Spécialiste en optimisation financière</p>
        </div>
        <div className="team-member">
          <div className="member-photo">
            <div className="photo-placeholder"></div>
          </div>
          <h3>Sophie Lambert</h3>
          <p className="member-role">Directrice Digital</p>
          <p className="member-desc">Expert en transformation digitale</p>
        </div>
      </div>
    </section>
  );
});

export default Team;