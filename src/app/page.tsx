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
      {/* HEADER */}
      <header className="header animate-fade-in-up">
        <div className="container header-content">
          <div className="logo">Suki Sushi</div>
          <nav>
            <a href="#menu" className="nav-link">La Carte</a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero container animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <div className="hero-text">
          <h1>Redécouvrez le Sushi</h1>
          <p>Le format cylindrique parfait, pratique et délicieux.</p>
          <a href="#menu" className="cta-button">Commander</a>
        </div>
        <div className="hero-image-container">
          <img src="/images/hero_sushi_packaging.png" alt="Suki Sushi Packaging" className="hero-image" />
        </div>
      </section>

      {/* MENU SECTION */}
      <section id="menu" className="menu-section container animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
        <h2 className="section-title">Les recettes que l'on propose</h2>
        <div className="separator"></div>

        <div className="menu-grid">
          {menuItems.map((item) => (
            <div key={item.id} className="menu-card">
              <div className="menu-card-image-container">
                <img src="/images/sushi_slice.png" alt={item.name} className="menu-card-image" />
              </div>
              <div className="menu-card-content">
                <div className="menu-card-header">
                  <h3>{item.name}</h3>
                  <span className="price">{item.price}</span>
                </div>
                <p className="description">{item.description}</p>
                <div className="add-button-container">
                  <button className="add-button">+</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="footer-note">
          <p>Les prix incluent une canette au choix ainsi qu'une sauce soja sucrée ou salée.</p>
        </div>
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
