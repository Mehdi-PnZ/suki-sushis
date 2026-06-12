import React from 'react';
import './Header.css';

export default function Header() {
  return (
    <header className="header animate-fade-in-up">
      <div className="container header-content">
        <div className="logo">
          <a href="/">Suki Sushi</a>
        </div>
        <nav>
          <a href="/menu" className="nav-link">La Carte</a>
        </nav>
      </div>
    </header>
  );
}
