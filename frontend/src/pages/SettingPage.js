import React, { useState } from 'react';
import Sidebar from '../components/common/Sidebar';
import { Toggle } from '../components/common/UI';
import useAuth from '../hooks/useAuth';
import userService from '../services/userService';
import toast from 'react-hot-toast';

const SettingsPage = () => {
  const { user, updateUserPreferences } = useAuth();
  const [prefs, setPrefs] = useState(user?.preferences || { email: true, whatsapp: true, portal: true });
  const [passwordData, setPasswordData] = useState({ current: '', new: '', confirm: '' });
  const [loading, setLoading] = useState(false);

  const channels = [
    { key: 'email', icon: '✉️', label: 'Email' },
    { key: 'whatsapp', icon: '💬', label: 'WhatsApp' },
    { key: 'portal', icon: '🌐', label: 'Portal Alerts' },
  ];

  const handlePrefToggle = async (key) => {
    const updated = { ...prefs, [key]: !prefs[key] };
    setPrefs(updated);
    try {
      await userService.updatePreferences(updated);
      updateUserPreferences(updated);
      toast.success('Preference updated');
    } catch {
      setPrefs(prefs);
      toast.error('Failed to update');
    }
  };

  const handleChangePassword = async () => {
    if (passwordData.new.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (passwordData.new !== passwordData.confirm) {
      toast.error("New password and confirm password don't match");
      return;
    }
    setLoading(true);
    try {
      await userService.changePassword(passwordData);
      toast.success('Password changed successfully');
      setPasswordData({ current: '', new: '', confirm: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm('Are you sure you want to delete your account? This cannot be undone.')) return;
    setLoading(true);
    try {
      await userService.deleteAccount();
      toast.success('Account deleted successfully');
      // redirect to logout or homepage
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <div className="topbar">
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h1 style={{ fontSize: 32, marginBottom: 4 }}>System Controls</h1>
            <p style={{ fontSize: 13, color: 'var(--text-hint)' }}>Configure your environment and security parameters.</p>
          </div>
        </div>

        <div className="page" style={{ padding: '0 40px 40px', display: 'flex', flexDirection: 'column', gap: 24 }}>
          
          {/* Notification Preferences */}
          <div className="card" style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 24, overflow: 'hidden' }}>
            <div className="card-header" style={{ padding: '24px 32px', borderBottom: '1px solid var(--glass-border)', fontSize: 18, fontWeight: 800, color: '#fff' }}>
              Notification Channels
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {channels.map((ch, i) => (
                <div key={ch.key} style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  padding: '20px 32px', borderBottom: i === 2 ? 'none' : '1px solid var(--glass-border)',
                  background: prefs[ch.key] ? 'rgba(255,255,255,0.02)' : 'transparent'
                }}>
                  <div style={{ 
                    width: 40, height: 40, borderRadius: 12, background: 'rgba(255,255,255,0.05)', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
                    border: '1px solid var(--glass-border)'
                  }}>
                    {ch.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{ch.label} Channel</div>
                    <div style={{ fontSize: 11, color: 'var(--text-hint)', marginTop: 2 }}>Institutional distribution via {ch.label}</div>
                  </div>
                  <Toggle isOn={prefs[ch.key]} onToggle={() => handlePrefToggle(ch.key)} />
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            {/* Change Password */}
            <div className="card" style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 24, overflow: 'hidden' }}>
              <div className="card-header" style={{ padding: '24px 32px', borderBottom: '1px solid var(--glass-border)', fontSize: 18, fontWeight: 800, color: '#fff' }}>
                Change Password
              </div>
              <div className="card-body" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="form-group">
                  <label className="form-label">Current Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="form-input"
                    value={passwordData.current}
                    onChange={e => setPasswordData({ ...passwordData, current: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">New Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="form-input"
                    value={passwordData.new}
                    onChange={e => setPasswordData({ ...passwordData, new: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Confirm New Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="form-input"
                    value={passwordData.confirm}
                    onChange={e => setPasswordData({ ...passwordData, confirm: e.target.value })}
                  />
                </div>
                <button className="btn btn-primary" onClick={handleChangePassword} disabled={loading} style={{ padding: '12px 24px', borderRadius: 14 }}>
                  {loading ? <span className="spinner" /> : 'Update Credentials'}
                </button>
              </div>
            </div>

            {/* Delete Account */}
            <div className="card" style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 24, overflow: 'hidden' }}>
              <div className="card-header" style={{ padding: '24px 32px', borderBottom: '1px solid var(--glass-border)', fontSize: 18, fontWeight: 800, color: '#fff' }}>
                Danger Zone
              </div>
              <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ 
                  padding: '16px 20px', background: 'rgba(239, 68, 68, 0.05)', borderRadius: 16, 
                  border: '1px solid rgba(239, 68, 68, 0.2)', fontSize: 13, color: '#F87171', lineHeight: 1.6
                }}>
                  <strong style={{ display: 'block', marginBottom: 4 }}>Account Deletion</strong>
                  Deleting your account will permanently remove your profile, communication preferences, and institutional data from the system.
                </div>
                <button 
                  className="btn" 
                  onClick={handleDeleteAccount} 
                  disabled={loading}
                  style={{ 
                    padding: '14px 24px', borderRadius: 14, background: 'rgba(239, 68, 68, 0.1)', 
                    color: '#EF4444', border: '1px solid rgba(239, 68, 68, 0.3)', fontWeight: 700
                  }}
                >
                  {loading ? <span className="spinner" /> : 'Delete My Account'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;