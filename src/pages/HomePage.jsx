import { useAuth } from '../context/AuthContext';
import './globals.css';

const HomePage = () => {
  const { isAdmin, user } = useAuth();

  const heroItems = [
    { title: 'Freshly Baked Daily', description: 'All our pastries baked fresh every morning', icon: '🥐' },
    { title: 'Quality Ingredients', description: 'We use only the finest organic ingredients', icon: '🌾' },
    { title: 'Happy Customers', description: 'Thousands of satisfied customers since 2024', icon: '😊' },
  ];

  if (isAdmin) {
    return <div style={{ padding: '60px 24px' }}>👨‍💼 Admin panel active. Go to <a href="/admin" style={{ color: 'var(--accent-cyan)' }}>Admin Panel</a></div>;
  }

  return (
    <section style={{ minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{
            background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
            '-webkit-background-clip': 'text',
            '-webkit-text-fill-color': 'transparent',
            fontSize: '4rem',
            fontWeight: '800',
            lineHeight: '1.2',
            letterSpacing: '2px',
          }}>
            🧁 Andy Bakery
          </h1>
          <p style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', margin: '24px 0', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
            Premium organic bakery goods delivered to your door. Made with love and the finest ingredients.
          </p>
          <div style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}>
            <a to="/menu" className="neon-btn" style={{
              padding: '14px 28px',
              fontSize: '1.1rem',
            }}>
              Browse Menu
            </a>
            {user ? (
              <a to="/cart" className="neon-outline" style={{
                padding: '14px 28px',
                fontSize: '1.1rem',
              }}>
                View Cart
              </a>
            ) : (
              <a to="/profile" className="neon-outline" style={{
                padding: '14px 28px',
                fontSize: '1.1rem',
              }}>
                Login & Order
              </a>
            )}
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '32px',
          marginTop: '60px',
        }}>
          {heroItems.map((item, i) => (
            <div
              key={i}
              style={{
                background: 'var(--bg-card)',
                borderRadius: '20px',
                padding: '40px 28px',
                textAlign: 'center',
                border: '1px solid rgba(0, 255, 239, 0.1)',
                transition: 'all 0.3s ease',
              }}
            >
              <span style={{ fontSize: '48px', marginBottom: '16px' }}>{item.icon}</span>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{item.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: '1.6' }}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomePage;