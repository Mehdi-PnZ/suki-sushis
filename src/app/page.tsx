import React from 'react';
import './page.css'; // We'll create specific styles for the page here

export default function Home() {
  const menuItems = [
    {
      id: 1,
      name: "Philadelphie",
      description: "Saumon, Avocat, Fromage, Masago",
      price: "12€",
    },
    {
      id: 2,
      name: "Veggie Suki",
      description: "Concombre, Avocat, Graines de sésames",
      price: "10€",
    },
    {
      id: 3,
      name: "Shrimp Suki",
      description: "Crevette, cream cheese, avocat, concombre",
      price: "12€",
    },
    {
      id: 4,
      name: "Suki Crousti",
      description: "Saumon, Avocat, Oignon frit",
      price: "12€",
    },
    {
      id: 5,
      name: "Suki Tuna",
      description: "Thon, Avocat, concombre, Mayonnaise",
      price: "12€",
    },
  ];

  return (
    <div className="app-container">
      {/* HERO SECTION */}
      <section className="hero container animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <div className="hero-text">
          <h1>Redécouvrez le Sushi</h1>
          <p>Le format cylindrique parfait, pratique et délicieux.</p>
          <a href="/menu" className="cta-button">Découvrir le Menu</a>
        </div>
        <div className="hero-image-container">
          <img src="/images/hero_sushi_packaging.png" alt="Suki Sushi Packaging" className="hero-image" />
        </div>
      </section>

      {/* MENU SECTION TEASER */}
      <section className="menu-section container animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
        <h2 className="section-title">Une expérience unique</h2>
        <div className="separator"></div>
        <p style={{ fontSize: '1.2rem', color: 'var(--color-text-light)', marginBottom: '2rem' }}>
          Plongez dans notre univers visuel et découvrez nos rouleaux exclusifs de façon inédite.
        </p>
        <a href="/menu" className="cta-button" style={{ fontSize: '1.1rem', padding: '1rem 3rem' }}>Voir la carte immersive</a>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Suki Sushi. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}
