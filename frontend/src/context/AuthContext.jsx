import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('quantumfleet_token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('quantumfleet_token');
      const storedUser = localStorage.getItem('quantumfleet_user');

      if (storedToken && storedUser) {
        try {
          setUser(JSON.parse(storedUser));
          setToken(storedToken);
          const refreshed = await api.getMe();
          setUser(refreshed);
          localStorage.setItem('quantumfleet_user', JSON.stringify(refreshed));
        } catch (err) {
          console.warn("Session expired, logging out:", err);
          logout();
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email, password, rememberMe = false) => {
    const res = await api.login({ email, password, remember_me: rememberMe });
    setToken(res.access_token);
    setUser(res.user);
    localStorage.setItem('quantumfleet_token', res.access_token);
    localStorage.setItem('quantumfleet_user', JSON.stringify(res.user));
    return res.user;
  };

  const register = async (userData) => {
    const res = await api.register(userData);
    setToken(res.access_token);
    setUser(res.user);
    localStorage.setItem('quantumfleet_token', res.access_token);
    localStorage.setItem('quantumfleet_user', JSON.stringify(res.user));
    return res.user;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('quantumfleet_token');
    localStorage.removeItem('quantumfleet_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
