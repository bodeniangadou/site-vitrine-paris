import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <span>Conseil</span>Expertise
        </div>
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <div className="nav-item" onClick={() => scrollToSection('accueil')}>
            Accueil
          </div>
          <div className="nav-item" onClick={() => scrollToSection('services')}>
            Services
          </div>
          <div className="nav-item" onClick={() => scrollToSection('apropos')}>
            À propos
          </div>
          <div className="nav-item" onClick={() => scrollToSection('equipe')}>
            Équipe
          </div>
          <div className="nav-item" onClick={() => scrollToSection('temoignages')}>
            Témoignages
          </div>
          <div className="nav-item" onClick={() => scrollToSection('contact')}>
            Contact
          </div>
        </div>
        <div className="menu-toggle" onClick={toggleMenu}>
          <span className={isMenuOpen ? 'active' : ''}></span>
          <span className={isMenuOpen ? 'active' : ''}></span>
          <span className={isMenuOpen ? 'active' : ''}></span>
        </div>
      </div>
    </nav>
  );
};

export default Header;