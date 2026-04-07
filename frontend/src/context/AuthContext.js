import React, { createContext, useState, useEffect } from 'react';
import authService from '../services/authService';


export const AuthContext = createContext(null);
 
export const AuthProvider = ({ children }) => {
  const [user,    setUser]    = useState(null);
  const [loading, setLoading] = useState(true);
 
  // ─── Restore session from token on mount ─────────────────
  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem('nh_token');
      if (token) {
        try {
          const profile = await authService.getMyProfile();
          setUser(profile);
        } catch {
          authService.logout();
        }
      }
      setLoading(false);
    };
    restoreSession();
  }, []);
 
  // ─── Login with email + password ─────────────────────────
  const login = async (email, password) => {
    const data = await authService.login(email, password);
    setUser(data.user);
    return data.user;
  };
 
  // ─── Login directly with token + user (used after register) ─
  const loginWithToken = (token, userObj) => {
    localStorage.setItem('nh_token', token);
    setUser(userObj);
    return userObj;
  };
 
  // ─── Logout ──────────────────────────────────────────────
  const logout = () => {
    authService.logout();
    setUser(null);
  };
 
  // ─── Update preferences in local state ───────────────────
  const updateUserPreferences = (preferences) => {
    setUser((prev) => ({ ...prev, preferences }));
  };
 
  return (
    <AuthContext.Provider value={{ user, loading, login, loginWithToken, logout, updateUserPreferences }}>
      {children}
    </AuthContext.Provider>
  );
};