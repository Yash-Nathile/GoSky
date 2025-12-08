import React, { useContext } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import './Header.css';

export default function Header() {
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand"><Link to="/">GoSky</Link></div>

        {isAuthenticated ? (
          <>
            <nav className="main-nav">
              <NavLink to="/" end>Home</NavLink>
              <NavLink to="/Announcement">Announcement</NavLink>
              {/* <NavLink to="/how-to-play">NFT</NavLink> */}
              <NavLink to="/nft">NFT</NavLink>
              <NavLink to="/faq">FAQs</NavLink>
              <NavLink to="/contact">Contact Us</NavLink>
            </nav>

            <div className="header-actions">
              <span style={{ marginRight: 10, color: '#333', fontSize: 14 }}>{user?.name || user?.email}</span>
              <button className="login-btn" onClick={handleLogout}>Logout</button>
            </div>
          </>
        ) : (
          <div style={{ marginLeft: 'auto' }}>
            <Link to="/login" className="login-btn">Login / Register</Link>
          </div>
        )}
      </div>
    </header>
  );
}