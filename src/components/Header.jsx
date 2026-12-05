import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import './globals.css';

const Header = () => {
  const { user, isAdmin, login, logout } = useAuth();
  const navigate = useNavigate();

  const handleLoginClick = () => {
    if (isAdmin) {
      navigate('/admin');
    } else {
      navigate('/profile');
    }
  };

  return (
    <header style={{
      background: 'rgba(10, 10, 15, 0.8)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(0, 255, 239, 0.3)',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      padding: '16px 32px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: '12px' }}>
          <h1 style={{
            fontSize: '1.8rem',
            fontWeight: '700',
            background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
            '-webkit-background-clip': 'text',
            '-webkit-text-fill-color': 'transparent',
            letterSpacing: '1px',
          }}>
            🧁 Andy Bakery
          </h1>
        </div>

        <nav style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Link to="/" style={{
            textDecoration: 'none',
            color: 'var(--text-secondary)',
            fontWeight: '500',
            transition: 'color 0.3s ease',
          }}>
            Home
          </Link>

          <Link to="/menu" style={{
            textDecoration: 'none',
            color: 'var(--text-secondary)',
            fontWeight: '500',
            transition: 'color 0.3s ease',
          }}>
            Menu
          </Link>

          <Link to="/cart" style={{
            textDecoration: 'none',
            color: 'var(--text-secondary)',
            fontWeight: '500',
            transition: 'color 0.3s ease',
          }}>
            Cart
          </Link>

          {user ? (
            <>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                Welcome, {user.username}
              </span>
              <button
                onClick={logout}
                className="neon-outline"
                style={{
                  marginLeft: '16px',
                  padding: '8px 16px',
                  fontSize: '0.85rem',
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => login(prompt('Enter your name to continue:')) || ''}
                className="neon-btn"
                style={{
                  padding: '8px 16px',
                  fontSize: '0.85rem',
                }}
              >
                Login/Register
              </button>
            </>
          )}

          {isAdmin && (
            <Link to="/admin" style={{
              textDecoration: 'none',
              color: 'var(--accent-cyan)',
              fontWeight: '500',
              fontSize: '0.85rem',
            }}>
              Admin
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;