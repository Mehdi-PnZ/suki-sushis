import React from 'react';
import './menu.css';

export default function MenuPage() {
  const menuItems = [
    {
      id: 1,
      name: "Philadelphie",
      subName: "SAUMON & FROMAGE",
      description: "Saumon, Avocat, Fromage, Masago",
    },
    {
      id: 2,
      name: "Veggie Suki",
      subName: "100% VÉGÉTARIEN",
      description: "Concombre, Avocat, Graines de sésames",
    },
    {
      id: 3,
      name: "Shrimp Suki",
      subName: "CREVETTE TEMPURA",
      description: "Crevette, cream cheese, avocat, concombre",
    },
    {
      id: 4,
      name: "Suki Crousti",
      subName: "SAUMON & OIGNONS",
      description: "Saumon, Avocat, Oignon frit",
    },
    {
      id: 5,
      name: "Suki Tuna",
      subName: "THON MOELLEUX",
      description: "Thon, Avocat, concombre, Mayonnaise",
    },
  ];

  return (
    <div className="menu-page-container fade-in">
      {/* Top Floating Pill Banner */}
      <div className="top-pill-container">
        <div className="top-pill-layer top-layer">
          NOUVELLE CARTE 2026 DISPONIBLE DÈS MAINTENANT !
        </div>
        <div className="top-pill-layer bottom-layer">
          <a href="/" className="pill-link">ACCUEIL</a>
          <div className="pill-divider-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <a href="#" className="pill-link">COMMANDER</a>
        </div>
      </div>

      {/* Full-Width Typography Header with Image */}
      <div className="hero-typography container">
        <div className="hero-typography-top">
          {/* Left: The Vertical Tube Image */}
          <div className="vertical-tube-container">
            <img src="/images/hero_sushi_packaging.png" alt="Suki Sushi Packaging" className="vertical-tube-img" />
          </div>

          {/* Center: The Manifesto Text */}
          <div className="manifesto-group">
            <h1 className="manifesto-title">
              PRATIQUE.<br />
              DÉLICIEUX.<br />
              RECOMMENCE.<span className="asterisk">*</span>
            </h1>
            <p className="asterisk-note">*PRENDS. SAVOURE. RECOMMENCE.</p>
          </div>

          {/* Right: The Badge */}
          <div className="limited-edition-badge">
            <h2>L'ORIGINAL</h2>
            <p>ROULEAUX CYLINDRIQUES</p>
          </div>
        </div>
      </div>

      {/* Menu Poster Layout: Center the rolls */}
      <div className="menu-poster-layout container">
        <div className="rolls-left-column full-width-rolls">
          {menuItems.map((item, index) => (
            <div key={item.id} className="horizontal-roll-wrapper" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="roll-tube">
                {/* Tube Body (Simulating the packaging text/logo) */}
                <div className="roll-branding">
                  <span className="roll-logo-text">suki<br />sushi</span>
                  <div className="arrows">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                      <path d="M13 17l5-5-5-5M6 17l5-5-5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Emerging Sushi Slice */}
              <div className="roll-slice-container">
                <img src="/images/sushi_slice.png" alt={item.name} className="roll-slice-img" />
              </div>

              {/* Product Info (Revealed on hover / positioned nicely) */}
              <div className="roll-info">
                <h3>{item.name}</h3>
                <p className="roll-subname">{item.subName}</p>
                <button className="small-add-btn">+</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
