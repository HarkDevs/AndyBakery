import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';
import './globals.css';

const MenuPage = () => {
  const { user } = useAuth();

  const categories = [
    'All',
    'Pastries',
    'Cakes',
    'Muffins',
    'Breads',
    'Cookies',
    'Tarts',
    'Savory',
    'Beverages',
    'Gift Sets',
  ];

  return (
    <section style={{ minHeight: '80vh', padding: '40px 20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{
          background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          fontSize: '2rem',
          marginBottom: '32px',
        }}>
          📜 Our Menu
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={(item) => alert(`${item.name} added to cart!`)}
            />
          ))}
        </div>

        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <Link to="/cart" className="neon-btn" style={{
            padding: '12px 28px',
            fontSize: '1rem',
          }}>
            🛒 Go to Cart
          </Link>
          {user && (
            <Link to="/cart" style={{
              marginLeft: '12px',
              fontSize: '0.875rem',
              color: 'var(--text-secondary)',
            }}>
              View Cart
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default MenuPage;