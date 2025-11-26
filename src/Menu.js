import React, { useState } from 'react';
import './Home.css';
import './Menu.css';
import logo from './EasyCucine.png';

function Home() {
  const [activeTab, setActiveTab] = useState('Home');

  const renderContent = () => {
    switch(activeTab) {
      case 'Home':
        return <p>Bienvenue sur EasyCucine !</p>;
      case 'Menu':
        return (
          <ul>
            <li>🍕 Pizza Margherita</li>
            <li>🍝 Spaghetti Carbonara</li>
            <li>🥗 Salade César</li>
          </ul>
        );
      case 'Contact':
        return <p>Contactez-nous à contact@easycucine.com</p>;
      default:
        return <p>Bienvenue sur EasyCucine !</p>;
    }
  };

  return (
    <div className="Home">
      <header className="Home-header">
        <img src={logo} className="Menu-logo" alt="logo" />
        <nav className="Home-nav">
          <button onClick={() => setActiveTab('Home')} className={activeTab === 'Home' ? 'active' : ''}>Home</button>
          <button onClick={() => setActiveTab('Menu')} className={activeTab === 'Menu' ? 'active' : ''}>Menu</button>
          <button onClick={() => setActiveTab('Contact')} className={activeTab === 'Contact' ? 'active' : ''}>Contact</button>
        </nav>
      </header>

      <div className="Home-content">
        {renderContent()}
      </div>
    </div>
  );
}

export default Home;
