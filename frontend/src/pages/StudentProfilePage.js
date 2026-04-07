import React, { useState, useEffect } from 'react';
import Sidebar from '../components/common/Sidebar';
import { Toggle } from '../components/common/UI';
import useAuth from '../hooks/useAuth';
import userService from '../services/userService';
import groupService from '../services/groupService';
import axiosInstance from '../utils/axiosInstance';
import { getInitials } from '../utils/helpers';
import toast from 'react-hot-toast';

const DEPARTMENTS = [
  'MScIT', 'MCA', 'BScIT', 'BCA', 'MBA', 'BCom', 'BA', 'BSc',
  'Computer Engineering', 'Information Technology', 'Other'
];
const SEMESTERS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

const StudentProfilePage = () => {
  const { user, updateUserPreferences } = useAuth();
  const [prefs, setPrefs]   = useState(user?.preferences || { email: true, whatsapp: true, portal: true });
  const [saving, setSaving] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [publicGroups, setPublicGroups] = useState([]);
  const [editForm, setEditForm] = useState({
    name:       user?.name       || '',
    phone:      user?.phone      || '',
    department: user?.department || '',
    semester:   user?.semester   || '',
    rollNo:     user?.rollNo     || '',
    groups:     user?.groups?.map(g => g._id || g) || [],
  });

  useEffect(() => {
    groupService.getPublicGroups().then(setPublicGroups).catch(() => {});
  }, []);

  const toggleGroup = (id) => {
    setEditForm(f => ({
      ...f,
      groups: f.groups.includes(id)
        ? f.groups.filter(g => g !== id)
        : [...f.groups, id]
    }));
  };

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

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      await axiosInstance.put('/users/profile', editForm);
      toast.success('Profile updated! Refreshing...');
      setEditMode(false);
      setTimeout(() => window.location.reload(), 1000);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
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
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">

        <div className="topbar">
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h1 style={{ fontSize: 32, marginBottom: 4 }}>Access Profile</h1>
            <p style={{ fontSize: 13, color: 'var(--text-hint)' }}>Manage your institutional identity and preferences.</p>
          </div>
          <button
            className={`btn ${editMode ? '' : 'btn-primary'}`}
            onClick={() => setEditMode(!editMode)}
            style={{ padding: '10px 24px', borderRadius: 12 }}
          >
            {editMode ? 'Dismiss' : '✏️ Edit Profile'}
          </button>
        </div>

        <div className="page" style={{ padding: '0 40px 40px' }}>
          <div className="two-col" style={{ gridTemplateColumns: '1fr 340px', gap: 24 }}>

            {/* Left: Profile info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

              {/* Avatar + name card */}
              <div className="card" style={{ padding: 40, background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 24, position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: -30, right: -30, width: 200, height: 200, background: 'var(--primary)', filter: 'blur(100px)', opacity: 0.1 }} />
                
                <div style={{ display: 'flex', alignItems: 'center', gap: 28, position: 'relative', zIndex: 1 }}>
                  <div style={{
                    width: 96, height: 96, borderRadius: 28,
                    background: 'linear-gradient(135deg, var(--primary), var(--secondary))', 
                    color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 36, fontWeight: 800, flexShrink: 0,
                    boxShadow: '0 20px 40px rgba(99, 102, 241, 0.3)',
                    fontFamily: 'var(--font-display)'
                  }}>
                    {getInitials(user?.name)}
                  </div>
                  <div>
                    <div style={{ fontSize: 32, fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', marginBottom: 4 }}>{user?.name}</div>
                    <div style={{ fontSize: 15, color: 'var(--text-hint)', marginBottom: 16 }}>{user?.email}</div>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      <span style={{ 
                        padding: '6px 14px', borderRadius: 10, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em',
                        background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', border: '1px solid rgba(99, 102, 241, 0.2)'
                      }}>
                        {user?.role}
                      </span>
                      {user?.department && (
                        <span style={{ 
                          padding: '6px 14px', borderRadius: 10, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em',
                          background: 'rgba(16, 185, 129, 0.1)', color: 'var(--secondary)', border: '1px solid rgba(16, 185, 129, 0.2)'
                        }}>
                          {user.department}
                        </span>
                      )}
                      {user?.semester && (
                        <span style={{ 
                          padding: '6px 14px', borderRadius: 10, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em',
                          background: 'rgba(255, 255, 255, 0.05)', color: '#fff', border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}>
                          Sem {user.semester}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal details */}
              <div className="card" style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 24, overflow: 'hidden' }}>
                <div className="card-header" style={{ padding: '24px 32px', borderBottom: '1px solid var(--glass-border)', fontSize: 18, fontWeight: 800, color: '#fff' }}>
                  Core Identity
                </div>
                {!editMode ? (
                  <div style={{ padding: '10px 0' }}>
                    {[
                      { label: 'Full Name',   value: user?.name },
                      { label: 'Official Email', value: user?.email },
                      { label: 'Phone Number', value: user?.phone || 'Not set' },
                      { label: 'Research / Dept', value: user?.department || 'Unassigned' },
                      { label: 'Current Term', value: user?.semester ? `Semester ${user.semester}` : 'N/A' },
                      { label: 'Student ID / Roll', value: user?.rollNo || 'Not available' },
                    ].map((item, i) => (
                      <div key={i} style={{
                        display: 'flex', alignItems: 'center',
                        padding: '16px 32px',
                        borderBottom: i === 5 ? 'none' : '1px solid var(--glass-border)',
                        background: i % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'transparent'
                      }}>
                        <span style={{ width: 180, fontSize: 13, color: 'var(--text-hint)', flexShrink: 0, fontWeight: 500 }}>{item.label}</span>
                        <span style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>{item.value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="card-body" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <div className="form-group">
                      <label className="form-label">Legal Full Name</label>
                      <input className="form-input" value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone Number (+91)</label>
                      <input className="form-input" placeholder="9876543210" value={editForm.phone} onChange={e => setEditForm({ ...editForm, phone: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Active Department</label>
                      <select className="form-input" value={editForm.department} onChange={e => setEditForm({ ...editForm, department: e.target.value })} style={{ appearance: 'none' }}>
                        {DEPARTMENTS.map(d => <option key={d} value={d} style={{ background: 'var(--bg-dark)' }}>{d}</option>)}
                      </select>
                    </div>
                    {user?.role === 'student' && (
                      <>
                        <div className="form-group">
                          <label className="form-label">Academic Semester</label>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
                            {SEMESTERS.map(s => (
                              <button key={s} type="button"
                                onClick={() => setEditForm({ ...editForm, semester: s })}
                                style={{
                                  padding: '10px 0', borderRadius: 12, cursor: 'pointer',
                                  border: `1.5px solid ${editForm.semester === s ? 'var(--primary)' : 'var(--glass-border)'}`,
                                  background: editForm.semester === s ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255,255,255,0.02)',
                                  color: editForm.semester === s ? '#fff' : 'var(--text-hint)',
                                  fontWeight: 700, fontSize: 13, transition: 'all 0.2s'
                                }}>{s}</button>
                            ))}
                          </div>
                        </div>
                        <div className="form-group">
                          <label className="form-label">Institutional Roll Number</label>
                          <input className="form-input" value={editForm.rollNo} onChange={e => setEditForm({ ...editForm, rollNo: e.target.value })} />
                        </div>
                      </>
                    )}
                    <button className="btn btn-primary" onClick={handleSaveProfile} disabled={saving} style={{ alignSelf: 'flex-start', padding: '12px 32px', borderRadius: 14 }}>
                      {saving ? <span className="spinner" /> : 'Update Identity'}
                    </button>
                  </div>
                )}
              </div>

              {/* My Groups */}
              <div className="card" style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 24, overflow: 'hidden' }}>
                <div className="card-header" style={{ padding: '24px 32px', borderBottom: '1px solid var(--glass-border)', fontSize: 18, fontWeight: 800, color: '#fff' }}>
                  Community Circles
                </div>
                {editMode ? (
                  <div className="card-body" style={{ padding: 24 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 300, overflowY: 'auto', paddingRight: 4 }}>
                      {publicGroups.map(g => (
                        <div key={g._id} onClick={() => toggleGroup(g._id)} style={{
                          display: 'flex', alignItems: 'center', gap: 14, padding: '16px',
                          borderRadius: 20, cursor: 'pointer', transition: 'all 0.2s',
                          border: `1.5px solid ${editForm.groups.includes(g._id) ? 'var(--primary)' : 'var(--glass-border)'}`,
                          background: editForm.groups.includes(g._id) ? 'rgba(99, 102, 241, 0.05)' : 'rgba(255,255,255,0.02)',
                        }}>
                          <div style={{
                            width: 20, height: 20, borderRadius: 6, flexShrink: 0,
                            border: `2px solid ${editForm.groups.includes(g._id) ? 'var(--primary)' : 'var(--glass-border)'}`,
                            background: editForm.groups.includes(g._id) ? 'var(--primary)' : 'transparent',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                          }}>
                            {editForm.groups.includes(g._id) && <span style={{ color: 'white', fontSize: 12 }}>✓</span>}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 14, fontWeight: 700, color: editForm.groups.includes(g._id) ? '#fff' : 'var(--text-hint)' }}>{g.name}</div>
                            {g.description && <div style={{ fontSize: 11, color: 'var(--text-hint)', opacity: 0.7 }}>{g.description}</div>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : !user?.groups || user.groups.length === 0 ? (
                  <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-hint)', fontSize: 14, background: 'rgba(255,255,255,0.01)' }}>
                    No group memberships found. Join circles to stay updated.
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {user.groups.map((g, i) => (
                      <div key={i} style={{
                        display: 'flex', alignItems: 'center', gap: 18,
                        padding: '18px 32px', borderBottom: i === user.groups.length - 1 ? 'none' : '1px solid var(--glass-border)'
                      }}>
                        <div style={{
                          width: 44, height: 44, borderRadius: 14,
                          background: 'rgba(99, 102, 241, 0.1)', display: 'flex',
                          alignItems: 'center', justifyContent: 'center', fontSize: 20,
                          border: '1px solid rgba(99, 102, 241, 0.2)'
                        }}>👥</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{g.name || g}</div>
                          <div style={{ fontSize: 11, color: 'var(--text-hint)', marginTop: 2 }}>Institutional Broadcast Circle</div>
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 12px', borderRadius: 10, background: 'rgba(255,255,255,0.05)', color: 'var(--text-hint)' }}>
                          {g.members?.length || 0} Members
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right: Notification preferences */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div className="card" style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 24, overflow: 'hidden' }}>
                <div className="card-header" style={{ padding: '24px 32px', borderBottom: '1px solid var(--glass-border)', fontSize: 16, fontWeight: 800, color: '#fff' }}>
                  Gateway Config
                </div>
                {channels.map((ch, i) => (
                  <div key={ch.key} style={{
                    display: 'flex', alignItems: 'center', gap: 16,
                    padding: '20px 32px', borderBottom: '1px solid var(--glass-border)',
                    background: prefs[ch.key] ? 'rgba(255,255,255,0.02)' : 'transparent'
                  }}>
                    <span style={{ fontSize: 24 }}>{ch.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{ch.label}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-hint)', marginTop: 2 }}>{ch.sub}</div>
                    </div>
                    <Toggle isOn={prefs[ch.key]} onToggle={() => handlePrefToggle(ch.key)} />
                  </div>
                ))}
                <div style={{ padding: '20px 32px', background: 'rgba(99, 102, 241, 0.05)' }}>
                  <div style={{ fontSize: 12, color: 'var(--primary)', lineHeight: 1.6, fontWeight: 500 }}>
                    Select your preferred transmission vectors. Disabling a relay will halt all broadcasts to that specific channel.
                  </div>
                </div>
              </div>

              {/* Account info */}
              <div className="card" style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 24, overflow: 'hidden' }}>
                <div className="card-header" style={{ padding: '24px 32px', borderBottom: '1px solid var(--glass-border)', fontSize: 16, fontWeight: 800, color: '#fff' }}>
                  System Meta
                </div>
                <div style={{ padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[
                    { label: 'Security Role', value: user?.role?.toUpperCase() },
                    { label: 'Cloud Status', value: 'SYNCHRONIZED', color: 'var(--secondary)' },
                    { label: 'Registry UID',  value: user?._id?.slice(-8).toUpperCase() },
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600 }}>
                      <span style={{ color: 'var(--text-hint)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.label}</span>
                      <span style={{ color: item.color || '#fff' }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfilePage;