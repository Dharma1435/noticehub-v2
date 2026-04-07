import React, { useState } from 'react';
import userService from '../../services/userService';
import { Toggle } from '../common/UI';
import toast from 'react-hot-toast';

// ─── Student notification channel preferences panel ───────────
const NotificationPrefs = ({ user, onUpdate }) => {
  const [prefs, setPrefs] = useState(
    user?.preferences || { email: true, whatsapp: true, portal: true }
  );
  const [saving, setSaving] = useState(false);

  // ─── Toggle a single preference and save to backend ───────
  const handleToggle = async (key) => {
    const updated = { ...prefs, [key]: !prefs[key] };
    setPrefs(updated);
    setSaving(true);
    try {
      await userService.updatePreferences(updated);
      if (onUpdate) onUpdate(updated);
      toast.success('Preferences updated');
    } catch {
      // Revert on failure
      setPrefs(prefs);
      toast.error('Failed to update preferences');
    } finally {
      setSaving(false);
    }
  };

  const channels = [
    { key: 'email',    icon: '✉️',  label: 'Email',        sub: user?.email || 'Not set' },
    { key: 'whatsapp', icon: '💬', label: 'WhatsApp',      sub: user?.phone || 'Not set' },
    { key: 'portal',   icon: '🌐', label: 'Portal Alerts', sub: 'In-app notifications' },
  ];

  return (
    <div className="card">
      <div className="card-header">
        Channel Preferences
        {saving && <span style={{ fontSize: 10, color: 'var(--primary)', fontWeight: 600, marginLeft: 8 }}>Syncing...</span>}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {channels.map((ch, i) => (
          <div
            key={ch.key}
            style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '16px 20px',
              borderBottom: i === channels.length - 1 ? 'none' : '1px solid var(--glass-border)',
              background: prefs[ch.key] ? 'rgba(255,255,255,0.02)' : 'transparent',
              transition: 'background 0.3s'
            }}
          >
            <div style={{ 
              width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.05)', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
              border: '1px solid var(--glass-border)'
            }}>
              {ch.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{ch.label}</div>
              <div style={{ fontSize: 11, color: 'var(--text-hint)', marginTop: 2 }}>{ch.sub}</div>
            </div>
            <Toggle isOn={prefs[ch.key]} onToggle={() => handleToggle(ch.key)} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationPrefs;
