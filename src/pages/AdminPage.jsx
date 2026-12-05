import { useState } from 'react';
import { useAuth, useNavigate } from '../context/AuthContext';
import './globals.css';

const AdminPage = () => {
  const { isAdmin, login } = useAuth();
  const navigate = useNavigate();
  const [adminPassword, setAdminPassword] = useState('');

  // Admin login handler
  const handleAdminLogin = () => {
    const ADMIN_PASSWORD = '12122012admin';
    if (adminPassword === ADMIN_PASSWORD) {
      login('BuAdmin', true);
      setAdminPassword('');
      navigate('/admin');
    } else {
      setAdminPassword('');
      alert('Incorrect admin password. The password is: 12122012admin');
    }
  };

  if (!isAdmin) {
    return (
      <div style={{
        padding: '60px 24px',
        maxWidth: '400px',
        margin: '0 auto',
        textAlign: 'center',
      }}>
        <h2 style={{
          background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          fontSize: '2rem',
          marginBottom: '24px',
        }}>
          🔐 Admin Login
        </h2>

        <p style={{ marginBottom: '32px', color: 'var(--text-secondary)' }}>
          Enter admin credentials to access the panel
        </p>

        <div style={{
          background: 'var(--bg-card)',
          borderRadius: '16px',
          padding: '32px',
          border: '1px solid rgba(0, 255, 239, 0.3)',
        }}>
          <input
            type="password"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            className="input-field"
            placeholder="Enter password"
            style={{ width: '100%', padding: '12px', marginBottom: '16px' }}
            required
          />
          <button
            onClick={handleAdminLogin}
            style={{
              width: '100%',
              padding: '12px',
              background: 'linear-gradient(135deg, var(--accent-orange), #e91e63)',
              border: 'none',
              borderRadius: '10px',
              color: '#0a0a0f',
              fontWeight: '600',
              fontSize: '1rem',
              cursor: 'pointer',
            }}
          >
            Admin Access
          </button>
        </div>

        <p style={{ marginTop: '24px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Password: <code style={{ color: 'var(--accent-cyan)', fontFamily: 'monospace' }}>12122012admin</code>
        </p>
      </div>
    );
  }

  // If admin is logged in, show minimal dashboard
  return (
    <section style={{ padding: '80px 24px 20px' }}>
      <h2 style={{
        background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
        '-webkit-background-clip': 'text',
        '-webkit-text-fill-color': 'transparent',
        fontSize: '2rem',
        textAlign: 'center',
        marginBottom: '32px',
      }}>
        👨‍💼 Admin Dashboard
      </h2>
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '32px' }}>
        Admin panel active. Use the navigation to manage the bakery.
      </p>
    </section>
  );
};

export default AdminPage;
