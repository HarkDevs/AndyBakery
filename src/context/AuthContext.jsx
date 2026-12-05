import React, { createContext, useContext, useState, useEffect } from 'react';

// Create context with default values
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Check if localStorage has stored auth data
  const storedUser = localStorage.getItem('andy-bakery-user');
  const storedToken = localStorage.getItem('andy-bakery-token');
  const storedIsAdmin = localStorage.getItem('andy-bakery-is-admin');

  const [user, setUser] = useState(storedUser ? JSON.parse(storedUser) : null);
  const [isAdmin, setIsAdmin] = useState(storedIsAdmin === 'true');
  const [token, setToken] = useState(storedToken || null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state from localStorage
  useEffect(() => {
    setLoading(false);
  }, []);

  // Login function
  const login = (username, isAdminUser = false) => {
    // Admin credentials check
    const ADMIN_USERNAME = 'BuAdmin';
    const ADMIN_PASSWORD = '12122012admin';

    if (isAdminUser && username === ADMIN_USERNAME) {
      const userData = {
        id: Date.now(),
        username: username,
        role: 'admin',
        name: 'Administrator',
      };
      setUser(userData);
      setIsAdmin(true);
      setToken(`admin-${Date.now()}`);
      localStorage.setItem('andy-bakery-user', JSON.stringify(userData));
      localStorage.setItem('andy-bakery-is-admin', 'true');
      localStorage.setItem('andy-bakery-token', `admin-${Date.now()}`);
      return { success: true, isRedirect: true };
    }

    // Regular user login/register
    if (username.trim()) {
      const userData = {
        id: Date.now(),
        username: username,
        role: 'user',
        name: username,
      };
      setUser(userData);
      setIsAdmin(false);
      setToken(`user-${Date.now()}`);
      localStorage.setItem('andy-bakery-user', JSON.stringify(userData));
      localStorage.setItem('andy-bakery-is-admin', 'false');
      localStorage.setItem('andy-bakery-token', `user-${Date.now()}`);
      return { success: true, isRedirect: false };
    }

    return { success: false, error: 'Invalid username' };
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setIsAdmin(false);
    setToken(null);
    localStorage.removeItem('andy-bakery-user');
    localStorage.removeItem('andy-bakery-is-admin');
    localStorage.removeItem('andy-bakery-token');
  };

  // Register function (same as login for this app)
  const register = (username) => login(username, false);

  // Toggle admin/login mode
  const toggleAuthMode = () => {
    setIsAdmin(!isAdmin);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <AuthContext.Provider value={{ user, isAdmin, token, login, logout, register, toggleAuthMode }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);