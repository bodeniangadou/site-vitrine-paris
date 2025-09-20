import React, { useState } from 'react';

const Navbar = ({ activeSection, scrollToSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = (sectionId) => {
    scrollToSection(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <span>Conseil</span>Expertise
        </div>
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <div 
            className={`nav-item ${activeSection === 'accueil' ? 'active' : ''}`} 
            onClick={() => handleNavClick('accueil')}
          >
            Accueil
          </div>
          <div 
            className={`nav-item ${activeSection === 'services' ? 'active' : ''}`} 
            onClick={() => handleNavClick('services')}
          >
            Services
          </div>
          <div 
            className={`nav-item ${activeSection === 'apropos' ? 'active' : ''}`} 
            onClick={() => handleNavClick('apropos')}
          >
            À propos
          </div>
          <div 
            className={`nav-item ${activeSection === 'equipe' ? 'active' : ''}`} 
            onClick={() => handleNavClick('equipe')}
          >
            Équipe
          </div>
          <div 
            className={`nav-item ${activeSection === 'temoignages' ? 'active' : ''}`} 
            onClick={() => handleNavClick('temoignages')}
          >
            Témoignages
          </div>
          <div 
            className={`nav-item ${activeSection === 'contact' ? 'active' : ''}`} 
            onClick={() => handleNavClick('contact')}
          >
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

export default Navbar;