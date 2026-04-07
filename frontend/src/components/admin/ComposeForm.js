import React, { useState } from 'react';
import { CHANNEL_CONFIGs } from '../../utils/helpers';
import useGroups from '../../hooks/useGroups';


const CATEGORIES = ['general', 'academic', 'event', 'urgent', 'placement', 'reminder'];

const INITIAL_FORM = {
  title:        '',
  body:         '',
  category:     'general',
  targetGroups: [],
  channels:     { email: true, whatsapp: false, portal: true },
  scheduledAt:  '',
};

const ComposeForm = ({ onSubmit, loading }) => {
  const [form, setForm] = useState(INITIAL_FORM);
  const { groups }      = useGroups();

  const toggleChannel = (key) => {
    setForm(prev => ({ ...prev, channels: { ...prev.channels, [key]: !prev.channels[key] } }));
  };

  const toggleGroup = (id) => {
    setForm(prev => ({
      ...prev,
      targetGroups: prev.targetGroups.includes(id)
        ? prev.targetGroups.filter(g => g !== id)
        : [...prev.targetGroups, id],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (!form.body.trim()) return;
    onSubmit({ ...form, scheduledAt: form.scheduledAt || null });
  };

  const channelConfig = [
    { key: 'email',    icon: '✉️',  label: 'Email',    color: 'var(--primary)' },
    { key: 'whatsapp', icon: '💬', label: 'WhatsApp', color: 'var(--secondary)' },
    { key: 'portal',   icon: '🌐', label: 'In-App',   color: 'var(--teal-400)' },
  ];

  return (
    <form onSubmit={handleSubmit}>
      <div className="two-col" style={{ gap: '32px' }}>

        {/* Left: notice content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, minWidth: 0 }}>
          <div style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 28, padding: 40, boxShadow: 'var(--shadow-premium)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>📝</div>
              <h3 style={{ fontSize: 22, fontWeight: 800, color: '#fff' }}>Compose Notice</h3>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              <div className="form-group">
                <label className="form-label">Notice Title</label>
                <input className="form-input" placeholder="e.g. Schedule for Annual Sports Meet 2024"
                  value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required 
                  style={{ fontSize: 16, padding: '16px 20px' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-input" value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })} 
                    style={{ padding: '16px 20px', fontSize: 15 }}>
                    {CATEGORIES.map(c => (
                      <option key={c} value={c} style={{ background: 'var(--bg-dark)' }}>
                        {c.charAt(0).toUpperCase() + c.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Schedule Date/Time</label>
                  <input className="form-input" type="datetime-local" value={form.scheduledAt}
                    onChange={e => setForm({ ...form, scheduledAt: e.target.value })} 
                    style={{ padding: '16px 20px', fontSize: 15 }} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Notice Body</label>
                <textarea className="form-input" placeholder="Enter the full content of the notice..."
                  value={form.body} onChange={e => setForm({ ...form, body: e.target.value })}
                  style={{ minHeight: 300, resize: 'vertical', fontSize: 16, lineHeight: 1.6, padding: '20px' }} required />
              </div>
            </div>
          </div>
        </div>

        {/* Right: groups + channels */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          
          {/* Channels */}
          <div className="card" style={{ padding: 32, background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 28 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', marginBottom: 20 }}>Notification Channels</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {channelConfig.map(ch => (
                <button
                  key={ch.key}
                  type="button"
                  onClick={() => toggleChannel(ch.key)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px',
                    borderRadius: 18, border: '1px solid', cursor: 'pointer', transition: 'all 0.2s',
                    background: form.channels[ch.key] ? `${ch.color}15` : 'rgba(255,255,255,0.02)',
                    borderColor: form.channels[ch.key] ? ch.color : 'var(--glass-border)',
                    color: form.channels[ch.key] ? '#fff' : 'var(--text-hint)'
                  }}
                >
                  <span style={{ fontSize: 24 }}>{ch.icon}</span>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{ch.label}</div>
                    <div style={{ fontSize: 11, opacity: 0.6 }}>{form.channels[ch.key] ? 'Enabled' : 'Disabled'}</div>
                  </div>
                  {form.channels[ch.key] && <span style={{ marginLeft: 'auto', width: 8, height: 8, borderRadius: '50%', background: ch.color, boxShadow: `0 0 10px ${ch.color}` }} />}
                </button>
              ))}
            </div>
          </div>

          {/* Target Audience */}
          <div className="card" style={{ padding: 32, background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 28 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', marginBottom: 20 }}>Target Audience</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 350, overflowY: 'auto', paddingRight: 6 }}>
              <label style={{ 
                display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 16, cursor: 'pointer',
                background: form.targetGroups.length === 0 ? 'rgba(99,102,241,0.1)' : 'rgba(255,255,255,0.02)',
                border: form.targetGroups.length === 0 ? '1px solid var(--primary)' : '1px solid var(--glass-border)',
                transition: 'all 0.2s'
              }}>
                <input type="checkbox" checked={form.targetGroups.length === 0}
                  onChange={() => setForm({ ...form, targetGroups: [] })} />
                <span style={{ fontSize: 14, fontWeight: 700, color: form.targetGroups.length === 0 ? '#fff' : 'var(--text-hint)' }}>All Students/Staff</span>
              </label>
              
              <div style={{ height: 1, margin: '12px 0', background: 'var(--glass-border)' }} />

              {groups.map(g => (
                <label key={g._id} style={{ 
                  display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 16, cursor: 'pointer',
                  background: form.targetGroups.includes(g._id) ? 'rgba(99,102,241,0.08)' : 'rgba(255,255,255,0.02)',
                  border: form.targetGroups.includes(g._id) ? '1px solid var(--primary)' : '1px solid var(--glass-border)',
                  transition: 'all 0.2s'
                }}>
                  <input type="checkbox" checked={form.targetGroups.includes(g._id)}
                    onChange={() => toggleGroup(g._id)} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: form.targetGroups.includes(g._id) ? '#fff' : 'var(--text-hint)' }}>{g.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-hint)', opacity: 0.7 }}>{g.members?.length || 0} members</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}
            style={{ width: '100%', padding: '20px', fontSize: 16, borderRadius: 24, boxShadow: '0 20px 40px rgba(99, 102, 241, 0.3)' }}>
            {loading
              ? <span className="spinner" />
              : form.scheduledAt ? 'Schedule Notice' : 'Send Notice'}
          </button>
        </div>
      </div>
    </form>
  );
};

export default ComposeForm;