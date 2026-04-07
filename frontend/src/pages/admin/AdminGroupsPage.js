import React, { useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import { Spinner, EmptyState } from '../../components/common/UI';
import useGroups from '../../hooks/useGroups';

const AdminGroupsPage = () => {
  const { groups, loading, createGroup, deleteGroup } = useGroups();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState({ name: '', description: '' });
  const [saving, setSaving]     = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    await createGroup({ name: form.name, description: form.description, members: [] });
    setForm({ name: '', description: '' });
    setShowForm(false);
    setSaving(false);
  };

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">

        <div className="topbar">
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h1 style={{ fontSize: 32, marginBottom: 4 }}>Recipient Groups</h1>
            <p style={{ fontSize: 13, color: 'var(--text-hint)' }}>Manage your audience groups for targeted notices.</p>
          </div>
          <button className={`btn ${showForm ? '' : 'btn-primary'}`} 
            onClick={() => setShowForm((v) => !v)}
            style={{ padding: '10px 24px', borderRadius: 12 }}>
            {showForm ? 'Dismiss' : '+ New Group'}
          </button>
        </div>

        <div className="page" style={{ padding: '0 40px 40px' }}>

          {/* Create group form */}
          {showForm && (
            <div className="card" style={{ marginBottom: 24, background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 24 }}>
              <div className="card-header" style={{ padding: '24px 32px', borderBottom: '1px solid var(--glass-border)', fontSize: 18, fontWeight: 800, color: '#fff' }}>
                Create New Group
              </div>
              <form onSubmit={handleCreate}>
                <div className="card-body" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div className="form-group">
                    <label className="form-label">Group Name</label>
                    <input
                      className="form-input"
                      placeholder="e.g. Graduation Batch 2024"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Description</label>
                    <input
                      className="form-input"
                      placeholder="Enter a brief description of the group"
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={saving}
                    style={{ alignSelf: 'flex-start', padding: '12px 32px', borderRadius: 14 }}
                  >
                    {saving ? <span className="spinner" /> : 'Create Group'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Groups list */}
          <div className="card" style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 24, overflow: 'hidden' }}>
            {loading ? (
              <div style={{ padding: 60 }}><Spinner /></div>
            ) : groups.length === 0 ? (
              <EmptyState title="No groups found" subtitle="Create your first group to start sending targeted notices." />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {groups.map((g, i) => (
                  <div
                    key={g._id}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 20,
                      padding: '20px 32px',
                      borderBottom: i === groups.length - 1 ? 'none' : '1px solid var(--glass-border)',
                      background: i % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'transparent',
                      transition: 'background 0.2s'
                    }}
                  >
                    <div
                      style={{
                        width: 48, height: 48, borderRadius: 16,
                        background: 'rgba(99, 102, 241, 0.1)', display: 'flex',
                        alignItems: 'center', justifyContent: 'center', fontSize: 22,
                        border: '1px solid rgba(99, 102, 241, 0.2)', color: 'var(--primary)'
                      }}
                    >
                      🗂️
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 16, color: '#fff' }}>{g.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-hint)', marginTop: 2 }}>
                        {g.description || 'No detailed context provided'}
                      </div>
                    </div>
                    <span style={{ 
                      padding: '6px 14px', borderRadius: 99, fontSize: 11, fontWeight: 700,
                      background: 'rgba(16, 185, 129, 0.1)', color: 'var(--secondary)',
                      border: '1px solid rgba(16, 185, 129, 0.2)', textTransform: 'uppercase', letterSpacing: '0.05em'
                    }}>
                      {g.members?.length || 0} Members
                    </span>
                    <button
                      className="btn"
                      style={{ 
                        padding: '8px 16px', fontSize: 12, borderRadius: 10,
                        background: 'rgba(239, 68, 68, 0.05)', color: '#F87171',
                        border: '1px solid rgba(239, 68, 68, 0.2)' 
                      }}
                      onClick={() => { if(window.confirm('Delete this group?')) deleteGroup(g._id) }}
                    >
                      Delete
                    </button>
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

export default AdminGroupsPage;
