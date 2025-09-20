import React, { forwardRef } from 'react';

const Testimonials = forwardRef((props, ref) => {
  return (
    <section id="temoignages" className="testimonials" ref={ref}>
      <div className="section-header">
        <h2>Témoignages</h2>
        <p>Ce que disent nos clients</p>
      </div>
      <div className="testimonials-slider">
        <div className="testimonial">
          <div className="testimonial-content">
            <p>"ConseilExpertise a révolutionné notre approche stratégique. Leurs conseils ont été déterminants pour notre croissance."</p>
          </div>
          <div className="testimonial-author">
            <h4>Pierre Leroy</h4>
            <p>PDG, Innovatech</p>
          </div>
        </div>
      </div>
    </section>
  );
});

export default Testimonials;