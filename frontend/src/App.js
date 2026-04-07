import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import useAuth from './hooks/useAuth';
import './styles/global.css';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminNoticesPage from './pages/admin/AdminNoticesPage';
import ComposeNoticePage from './pages/admin/ComposeNoticePage';
import AdminRecipientsPage from './pages/admin/AdminRecipientsPage';
import AdminGroupsPage from './pages/admin/AdminGroupsPage';
import AdminLogsPage from './pages/admin/AdminLogsPage';
import UserNoticesPage from './pages/user/UserNoticesPage';
import StudentProfilePage from './pages/StudentProfilePage';
import SavedNoticesPage from './pages/SavedNoticesPage';
import NotificationsPage from './pages/NotificationsPage';
import SettingsPage from './pages/SettingPage';

// ─── Route guards ─────────────────────────────────────────────
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;
  return user ? children : <Navigate to="/login" replace />;
};

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'student') return <Navigate to="/notices" replace />;
  return children;
};

const StaffRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'student') return <Navigate to="/notices" replace />;
  return children;
};

const AppRoutes = () => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

  const homeRedirect = user
    ? user.role === 'student' ? '/notices' : '/admin'
    : '/login';

  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={user ? <Navigate to={homeRedirect} replace /> : <LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Admin only */}
      <Route path="/admin" element={<AdminRoute><AdminDashboardPage /></AdminRoute>} />
      <Route path="/admin/recipients" element={<AdminRoute><AdminRecipientsPage /></AdminRoute>} />
      <Route path="/admin/groups" element={<AdminRoute><AdminGroupsPage /></AdminRoute>} />
      <Route path="/admin/logs/:channel" element={<AdminRoute><AdminLogsPage /></AdminRoute>} />

      {/* Admin + Staff */}
      <Route path="/admin/notices" element={<StaffRoute><AdminNoticesPage /></StaffRoute>} />
      <Route path="/admin/compose" element={<StaffRoute><ComposeNoticePage /></StaffRoute>} />

      {/* Student routes */}
      <Route path="/notices"       element={<PrivateRoute><UserNoticesPage /></PrivateRoute>} />
      <Route path="/notices/saved" element={<PrivateRoute><SavedNoticesPage /></PrivateRoute>} />
      <Route path="/notifications" element={<PrivateRoute><NotificationsPage /></PrivateRoute>} />

      <Route path="/profile" element={<PrivateRoute><StudentProfilePage /></PrivateRoute>} />
      <Route path="/settings" element={
        <PrivateRoute>
          <SettingsPage />
        </PrivateRoute>
      } />

      {/* Root */}
      <Route path="/" element={<Navigate to={homeRedirect} replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { fontFamily: 'DM Sans, sans-serif', fontSize: 13 },
          success: { duration: 3000 },
          error: { duration: 4000 },
        }}
      />
      <AppRoutes />
    </AuthProvider>
  </BrowserRouter>
);

export default App;
