import React, { useState } from 'react';
import Sidebar  from '../../components/common/Sidebar';
import { Spinner, EmptyState } from '../../components/common/UI';
import { getInitials } from '../../utils/helpers';
import useUsers from '../../hooks/useUsers';

const AdminRecipientsPage = () => {
  const { users, loading, deleteUser } = useUsers();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const filtered = users.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
                        u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole   = roleFilter === 'all' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const handleDelete = async (userId, name) => {
    if (!window.confirm(`Delete user "${name}"?`)) return;
    await deleteUser(userId);
  };

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">

        <div className="topbar">
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h1 style={{ fontSize: 32, marginBottom: 4 }}>User Management</h1>
            <p style={{ fontSize: 13, color: 'var(--text-hint)' }}>View and manage all registered accounts in the system.</p>
          </div>
          <div className="topbar-actions">
            <div className="search-box" style={{ width: 300 }}>
              <span>🔍</span>
              <input
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="page" style={{ padding: '0 40px 40px' }}>
          {/* Role filter */}
          <div className="filter-bar" style={{ 
            marginBottom: 24, gap: 12, display: 'flex', alignItems: 'center',
            background: 'var(--glass)', padding: '10px 20px', borderRadius: 16, border: '1px solid var(--glass-border)'
          }}>
            {['all', 'student', 'staff', 'admin'].map((r) => (
              <button
                key={r}
                className={`filter-chip${roleFilter === r ? ' active' : ''}`}
                onClick={() => setRoleFilter(r)}
                style={{ 
                  padding: '8px 16px', borderRadius: 12, fontSize: 13, fontWeight: 700, 
                  background: roleFilter === r ? 'var(--primary)' : 'transparent',
                  color: roleFilter === r ? '#fff' : 'var(--text-hint)',
                  border: 'none', cursor: 'pointer', transition: 'all 0.2s', textTransform: 'capitalize'
                }}
              >
                {r}
              </button>
            ))}
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--secondary)' }} />
              <span style={{ fontSize: 13, color: '#fff', fontWeight: 600 }}>
                {filtered.length} Users Found
              </span>
            </div>
          </div>

          <div className="card" style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 24, overflow: 'hidden' }}>
            {loading ? (
              <div style={{ padding: 60 }}><Spinner /></div>
            ) : filtered.length === 0 ? (
              <EmptyState title="No records match your criteria" subtitle="Try refining your search or filters." />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {filtered.map((u, i) => (
                  <div
                    key={u._id}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 20,
                      padding: '16px 32px',
                      borderBottom: i === filtered.length - 1 ? 'none' : '1px solid var(--glass-border)',
                      background: i % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'transparent',
                      transition: 'background 0.2s'
                    }}
                  >
                    <div className="avatar" style={{ 
                      width: 44, height: 44, borderRadius: 14, background: 'var(--primary)', color: '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 15,
                      boxShadow: '0 8px 16px rgba(99, 102, 241, 0.2)'
                    }}>
                      {getInitials(u.name)}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 15, color: '#fff' }}>{u.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-hint)', marginTop: 2 }}>{u.email}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      {u.phone && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-hint)', background: 'rgba(255,255,255,0.05)', padding: '4px 10px', borderRadius: 8 }}>
                          <span>📱</span> {u.phone}
                        </div>
                      )}
                      {u.department && (
                        <span style={{ 
                          padding: '4px 12px', borderRadius: 10, fontSize: 10, fontWeight: 700,
                          background: 'rgba(16, 185, 129, 0.1)', color: 'var(--secondary)', border: '1px solid rgba(16, 185, 129, 0.2)',
                          textTransform: 'uppercase', letterSpacing: '0.05em'
                        }}>
                          {u.department}
                        </span>
                      )}
                      <span style={{ 
                        padding: '4px 12px', borderRadius: 10, fontSize: 10, fontWeight: 700,
                        background: u.role === 'admin' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(255,255,255,0.05)', 
                        color: u.role === 'admin' ? '#F87171' : '#fff', 
                        border: u.role === 'admin' ? '1px solid rgba(239, 68, 68, 0.2)' : '1px solid rgba(255,255,255,0.1)',
                        textTransform: 'uppercase', letterSpacing: '0.05em'
                      }}>
                        {u.role}
                      </span>
                      <button
                        className="btn"
                        style={{ 
                          padding: '8px 16px', fontSize: 12, borderRadius: 10, minWidth: 80,
                          background: 'rgba(239, 68, 68, 0.05)', color: '#F87171',
                          border: '1px solid rgba(239, 68, 68, 0.2)' 
                        }}
                        onClick={() => handleDelete(u._id, u.name)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminRecipientsPage;
