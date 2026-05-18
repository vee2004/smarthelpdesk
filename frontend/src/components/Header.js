import React from 'react';
import './Header.css';

function Header({ onNewTicket }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">🎫</span>
            <span className="logo-text">SmartHelpdesk</span>
          </div>
          <div className="tagline">AI-Powered IT Support</div>
        </div>
        <div className="header-right">
          <button className="btn btn-primary" onClick={onNewTicket}>
            <span>➕</span>
            New Ticket
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
