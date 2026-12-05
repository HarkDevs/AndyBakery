import React, { useState, useEffect } from 'react';
import { useAuth, useNavigate } from '../context/AuthContext';
import { sendOrderToTelegram } from '../services/telegramService';
import './globals.css';

const CartPage = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('andy-bakery-cart');
    if (stored) setItems(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('andy-bakery-cart', JSON.stringify(items));
  }, [items]);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const removeFromCart = (productId) => setItems(items.filter((item) => item.id !== productId));

  const checkout = async () => {
    if (!user) {
      setError('Please login or register to place an order');
      return;
    }
    if (items.length === 0) {
      setError('Your cart is empty');
      return;
    }
    setIsCheckingOut(true);
    setError('');
    const order = {
      id: Date.now(),
      customerName: user.username,
      phone: user.phone || 'Not provided',
      items: [...items],
      total,
      timestamp: new Date().toISOString(),
    };
    const result = await sendOrderToTelegram(order);
    setIsCheckingOut(false);
    if (result.success) {
      setOrderSuccess(true);
      setItems([]);
      setTimeout(() => navigate('/'), 3000);
    } else {
      setError('Failed to send order. Please try again.');
    }
  };

  if (isAdmin) {
    return null;
  }

  return null;
};

export default CartPage;