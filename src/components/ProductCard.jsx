import React from 'react';
import './globals.css';

const ProductCard = ({ product, onAddToCart }) => {
  const [isAdded, setIsAdded] = React.useState(false);

  const handleAddToCart = () => {
    onAddToCart(product);
    setIsAdded(true);
    // Reset after 2 seconds
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <article className="product-card">
      {/* Image placeholder with futuristic styling */}
      <div style={{
        width: '100%',
        height: 200,
        background: 'linear-gradient(135deg, #1a1a24 0%, #0f0f15 100%)',
        borderRadius: '12px 12px 0 0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '-24px -24px 16px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <span style={{
          color: 'var(--accent-cyan)',
          fontSize: '80px',
          fontWeight: 'bold',
          textShadow: '0 0 20px var(--border-glow)',
        }}>
          🧁
        </span>
      </div>

      <div style={{ padding: '0 24px 24px' }}>
        <h3 style={{
          fontSize: '1.2rem',
          fontWeight: '600',
          marginBottom: '8px',
          background: 'linear-gradient(135deg, var(--text-primary), var(--text-secondary))',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
        }}>
          {product.name}
        </h3>

        <p style={{
          fontSize: '0.875rem',
          color: 'var(--text-secondary)',
          marginBottom: '12px',
          lineHeight: '1.4',
        }}>
          {product.description}
        </p>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: '1px solid rgba(0, 255, 239, 0.1)',
          paddingTop: '12px',
        }}>
          <span style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: 'var(--accent-cyan)',
          }}>
            $ {product.price.toFixed(2)}
          </span>

          <button
            onClick={handleAddToCart}
            disabled={isAdded}
            style={{
              padding: '8px 16px',
              background: isAdded ? 'var(--accent-cyan)' : 'var(--accent-purple)',
              border: 'none',
              borderRadius: '8px',
              color: isAdded ? '#0a0a0f' : '#0a0a0f',
              fontWeight: '600',
              fontSize: '0.875rem',
              cursor: isAdded ? 'default' : 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            {isAdded ? 'Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;