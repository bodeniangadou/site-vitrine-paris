import React from 'react';

const Footer = ({ scrollToSection }) => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>ConseilExpertise</h3>
          <p>Solutions stratégiques pour votre croissance</p>
        </div>
        <div className="footer-section">
          <h4>Navigation</h4>
          <ul>
            <li onClick={() => scrollToSection('accueil')}>Accueil</li>
            <li onClick={() => scrollToSection('services')}>Services</li>
            <li onClick={() => scrollToSection('apropos')}>À propos</li>
            <li onClick={() => scrollToSection('contact')}>Contact</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Legal</h4>
          <ul>
            <li>Mentions légales</li>
            <li>Politique de confidentialité</li>
            <li>CGV</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2023 ConseilExpertise. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;