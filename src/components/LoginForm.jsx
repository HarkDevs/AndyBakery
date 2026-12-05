import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './globals.css';

const LoginForm = ({ isAdmin = false, onClose }) => {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, toggleAuthMode } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Please enter a username');
      return;
    }

    setLoading(true);
    setError('');

    const result = isAdmin 
      ? login(username, true)  // Admin login
      : login(username, false); // User login/registration

    setLoading(false);

    if (result.success) {
      if (result.isRedirect && isAdmin) {
        // Admin login successful - redirect to admin panel
        onClose && onClose();
        navigate('/admin');
      } else {
        // User login/registration successful
        onClose && onClose();
        navigate('/profile');
      }
    } else {
      setError(result.error || 'Login failed');
    }
  };

  return (
    <div className="glass-panel" style={{
      width: '380px',
      maxWidth: '90vw',
      padding: '40px 32px',
      margin: '80px auto',
    }}>
      <h2 style={{
        textAlign: 'center',
        marginBottom: '24px',
        fontSize: '1.8rem',
        background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        letterSpacing: '1px',
      }}>
        {isAdmin ? 'Admin Login' : 'Andy Bakery'}
      </h2>

      {error && (
        <div style={{
          background: 'rgba(255, 50, 50, 0.1)',
          border: '1px solid rgba(255, 50, 50, 0.3)',
          borderRadius: '8px',
          padding: '12px',
          marginBottom: '16px',
          textAlign: 'center',
          color: '#ff3232',
          fontSize: '0.875rem',
        }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{
            fontSize: '0.875rem',
            color: 'var(--text-secondary)',
            fontWeight: '500',
          }}>
            {isAdmin ? 'Admin Password' : 'Your Name'}
          </label>
          <input
            type={isAdmin ? 'password' : 'text'}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="input-field"
            placeholder={isAdmin ? 'Enter password' : 'Enter your name'}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: isAdmin ? '12px' : '12px 28px',
            background: isAdmin 
              ? 'linear-gradient(135deg, var(--accent-orange), #e91e63)'
              : 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
            border: 'none',
            borderRadius: '10px',
            color: '#0a0a0f',
            fontWeight: '600',
            fontSize: '1rem',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s ease',
            width: '100%',
          }}
        >
          {loading ? 'Logging in...' : isAdmin ? 'Admin Access' : 'Continue'}
        </button>
      </form>

      <div style={{
        marginTop: '20px',
        textAlign: 'center',
        fontSize: '0.875rem',
        color: 'var(--text-secondary)',
      }}>
        {isAdmin ? (
          <p>Password: <code style={{ color: 'var(--accent-cyan)', fontFamily: 'monospace' }}>12122012admin</code></p>
        ) : (
          <p>New customers: enter your name to start ordering</p>
        )}
      </div>
    </div>
  );
};

export default LoginForm;