import React, { forwardRef } from 'react';

const Hero = forwardRef(({ scrollToSection }, ref) => {
  return (
    <section id="accueil" className="hero" ref={ref}>
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="title-line">Solutions stratégiques</span>
          <span className="title-line">pour votre croissance</span>
        </h1>
        <p className="hero-subtitle">
          Nous transformons les défis complexes en opportunités de croissance durable
        </p>
        <button className="cta-button" onClick={() => scrollToSection('services')}>
          Découvrir nos services
        </button>
      </div>
      <div className="hero-visual">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>
    </section>
  );
});

export default Hero;