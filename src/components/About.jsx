import React, { forwardRef, useEffect, useRef } from 'react';

const About = forwardRef((props, ref) => {
  const statsRef = useRef([]);
  
  useEffect(() => {
    const animateValue = (obj, start, end, duration) => {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          statsRef.current.forEach((stat) => {
            const value = parseInt(stat.getAttribute('data-target'));
            animateValue(stat, 0, value, 2000);
          });
        }
      });
    }, { threshold: 0.5 });
    
    statsRef.current.forEach((stat) => {
      if (stat) observer.observe(stat);
    });
    
    return () => {
      statsRef.current.forEach((stat) => {
        if (stat) observer.unobserve(stat);
      });
    };
  }, []);

  return (
    <section id="apropos" className="about" ref={ref}>
      <div className="about-content">
        <div className="about-text">
          <h2>Notre approche</h2>
          <p>
            Fondée en 2010, ConseilExpertise accompagne les entreprises dans leur développement
            grâce à une approche sur-mesure et des solutions innovantes.
          </p>
          <p>
            Notre équipe d'experts combine expertise sectorielle et vision stratégique pour
            vous aider à relever vos défis et saisir les opportunités de croissance.
          </p>
          <div className="stats-container">
            <div className="stat">
              <span className="stat-number" data-target="250" ref={el => statsRef.current[0] = el}>0</span>
              <span className="stat-label">Projets réalisés</span>
            </div>
            <div className="stat">
              <span className="stat-number" data-target="98" ref={el => statsRef.current[1] = el}>0</span>
              <span className="stat-label">% de satisfaction</span>
            </div>
            <div className="stat">
              <span className="stat-number" data-target="15" ref={el => statsRef.current[2] = el}>0</span>
              <span className="stat-label">Ans d'expertise</span>
            </div>
          </div>
        </div>
        <div className="about-visual">
          <div className="image-placeholder">
            <div className="pattern-dots"></div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default About;