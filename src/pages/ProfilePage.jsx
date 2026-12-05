import React, { useState } from 'react';
import { useAuth, useNavigate } from '../context/AuthContext';
import LoginForm from '../components/LoginForm';
import './globals.css';

const ProfilePage = () => {
  const { user, isAdmin, login, logout } = useAuth();
  const navigate = useNavigate();
  const [showRegister, setShowRegister] = useState(false);

  if (isAdmin) {
    return null;
  }

  return (
    <section style={{ minHeight: '80vh', padding: '40px 20px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{
          background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          fontSize: '2rem',
          textAlign: 'center',
          marginBottom: '32px',
        }}>
          👤 {user ? 'My Profile' : 'Sign In / Register'}
        </h2>

        {user ? (
          <>
            <div style={{ background: 'var(--bg-card)', borderRadius: '16px', padding: '32px', textAlign: 'center' }}>
              <div style={{ width: 100, height: 100, background: 'linear-gradient(135deg, #1a1a24, #0f0f15)', margin: '0 auto 24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '48px', color: 'var(--accent-cyan)' }}>👤</span>
              </div>
              <h3 style={{ marginBottom: '8px' }}>{user.name}</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>Member since recent</p>
              <button onClick={logout} className="neon-outline" style={{
                padding: '10px 20px',
                background: 'transparent',
                border: '1px solid var(--accent-cyan)',
                color: 'var(--accent-cyan)',
                borderRadius: '10px',
                fontSize: '0.875rem',
                marginTop: '16px',
              }}>
                Logout
              </button>
            </div>
          </>
        ) : (
          <>
            <LoginForm
              isAdmin={false}
              onClose={() => navigate('/menu')}
            />
          </>
        )}
      </div>
    </section>
  );
};

export default ProfilePage;