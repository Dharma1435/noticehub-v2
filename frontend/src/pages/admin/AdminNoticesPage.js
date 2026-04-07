import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar    from '../../components/common/Sidebar';
import NoticeCard from '../../components/common/NoticeCard';
import NoticeModal from '../../components/common/NoticeModal';
import { Spinner, EmptyState, FilterBar } from '../../components/common/UI';
import useNotices from '../../hooks/useNotices';

const STATUS_FILTERS = [
  { value: 'all',       label: 'All'       },
  { value: 'sent',      label: 'Sent'      },
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'draft',     label: 'Draft'     },
];

const CATEGORY_FILTERS = [
  { value: 'all',       label: 'All Categories' },
  { value: 'academic',  label: 'Academic'       },
  { value: 'event',     label: 'Events'         },
  { value: 'urgent',    label: 'Urgent'         },
  { value: 'placement', label: 'Placement'      },
  { value: 'reminder',  label: 'Reminder'       },
];

const AdminNoticesPage = () => {
  const navigate = useNavigate();
  const [status,   setStatus]   = useState('all');
  const [category, setCategory] = useState('all');
  const [search,   setSearch]   = useState('');
  const [page,     setPage]     = useState(1);
  const [selectedNotice, setSelectedNotice] = useState(null);

  const { notices, total, loading, resendNotice } = useNotices({ status, category, page });

  const filtered = notices.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.body.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-shell">
      <NoticeModal notice={selectedNotice} onClose={() => setSelectedNotice(null)} />
      <Sidebar />
      <div className="main-content">

        <div className="topbar">
          <h1>All Notices</h1>
          <div className="topbar-actions">
            <div className="search-box">
              <span>🔍</span>
              <input
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="btn btn-primary" onClick={() => navigate('/admin/compose')}>
              + New
            </button>
          </div>
        </div>

        <div className="page">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
            {/* Status filter */}
            <FilterBar options={STATUS_FILTERS} active={status} onChange={(v) => { setStatus(v); setPage(1); }} />

            {/* Category filter */}
            <FilterBar options={CATEGORY_FILTERS} active={category} onChange={(v) => { setCategory(v); setPage(1); }} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, color: '#fff', fontWeight: 600 }}>Notice Archive</h3>
            <span style={{ fontSize: 13, color: 'var(--text-hint)' }}>Showing {filtered.length} of {total} items</span>
          </div>

          <div className="notices-list" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {loading ? (
              <Spinner />
            ) : filtered.length === 0 ? (
              <div className="card" style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)' }}>
                <EmptyState title="No notices found" subtitle="Try a different filter or compose a new notice." />
              </div>
            ) : (
              filtered.map((n) => (
                <NoticeCard
                  key={n._id}
                  notice={n}
                  isAdmin
                  onResend={resendNotice}
                  onClick={(n) => setSelectedNotice(n)}
                />
              ))
            )}
          </div>

          {/* Pagination */}
          {total > 15 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, marginTop: 40, padding: '20px 0' }}>
              <button className="btn" disabled={page === 1} onClick={() => setPage((p) => p - 1)}
                style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', padding: '8px 20px' }}>
                ← Previous
              </button>
              <div style={{ padding: '8px 16px', borderRadius: 12, background: 'rgba(255,255,255,0.05)', fontSize: 13, color: '#fff', fontWeight: 600 }}>
                {page} / {Math.ceil(total / 15)}
              </div>
              <button className="btn" disabled={notices.length < 15} onClick={() => setPage((p) => p + 1)}
                style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', padding: '8px 20px' }}>
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminNoticesPage;
