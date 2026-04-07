import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Sidebar             from '../../components/common/Sidebar';
import NoticeCard          from '../../components/common/NoticeCard';
import NoticeModal         from '../../components/common/NoticeModal';
import HeroBanner          from '../../components/user/HeroBanner';
import NotificationPrefs   from '../../components/user/NotificationPrefs';
import RecentActivity      from '../../components/user/RecentActivity';
import { Spinner, EmptyState, FilterBar } from '../../components/common/UI';
import useAuth             from '../../hooks/useAuth';
import useNotices          from '../../hooks/useNotices';

const CATEGORY_FILTERS = [
  { value: 'all',       label: 'All'       },
  { value: 'academic',  label: 'Academic'  },
  { value: 'event',     label: 'Events'    },
  { value: 'urgent',    label: 'Urgent'    },
  { value: 'placement', label: 'Placement' },
  { value: 'reminder',  label: 'Reminder'  },
];

const UserNoticesPage = () => {
  const { user, updateUserPreferences } = useAuth();
  
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'all';

  const setCategory = (newCategory) => {
    setSearchParams(prev => {
      if (newCategory === 'all') prev.delete('category');
      else prev.set('category', newCategory);
      return prev;
    });
  };

  const [search,   setSearch]   = useState('');
  const [selectedNotice, setSelectedNotice] = useState(null);

  const { notices, loading, toggleSave, markAsRead } = useNotices({ category });

  // ─── Compute derived state ────────────────────────────────
  const unreadCount = useMemo(() => notices.filter((n) => !n.isRead).length,  [notices]);
  const savedCount  = useMemo(() => notices.filter((n) => n.isSaved).length,  [notices]);

  const filtered = useMemo(
    () => notices.filter((n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.body.toLowerCase().includes(search.toLowerCase())
    ),
    [notices, search]
  );

  // ─── Mark as read when notice is clicked ─────────────────
  const handleClick = async (notice) => {
    if (!notice.isRead) {
      markAsRead(notice._id);
    }
    setSelectedNotice(notice);
  };

  return (
    <div className="app-shell">
      <NoticeModal notice={selectedNotice} onClose={() => setSelectedNotice(null)} />
      <Sidebar unreadCount={unreadCount} />
      <div className="main-content">

        {/* Topbar */}
        <div className="topbar">
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h1 style={{ fontSize: 32, marginBottom: 4 }}>Notice Feed</h1>
            <p style={{ fontSize: 13, color: 'var(--text-hint)' }}>Personalized institutional broadcast stream.</p>
          </div>
          <div className="topbar-actions">
            <div className="search-box" style={{ width: 300 }}>
              <span>🔍</span>
              <input
                placeholder="Search your feed..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="page" style={{ padding: '0 40px 40px' }}>

          {/* Hero banner */}
          <HeroBanner
            user={user}
            unreadCount={unreadCount}
            totalCount={notices.length}
            savedCount={savedCount}
          />

          <div style={{ marginBottom: 32 }}>
            {/* Category filters */}
            <FilterBar
              options={CATEGORY_FILTERS}
              active={category}
              onChange={setCategory}
            />
          </div>

          <div className="two-col" style={{ gridTemplateColumns: '1fr 340px', alignItems: 'flex-start', gap: 32 }}>

            {/* Notice feed - No card container here, individual notices are cards enough */}
            <div className="notices-feed" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {loading ? (
                <div style={{ padding: 60 }}><Spinner text="Fetching latest broadcasts..." /></div>
              ) : filtered.length === 0 ? (
                <div className="card" style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 24 }}>
                  <EmptyState
                    title="Feed is clear"
                    subtitle="You have no notifications in this category. Check back later."
                  />
                </div>
              ) : (
                filtered.map((n) => (
                  <NoticeCard
                    key={n._id}
                    notice={n}
                    onSave={toggleSave}
                    onClick={handleClick}
                  />
                ))
              )}
            </div>

            {/* Right sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24, position: 'sticky', top: 0 }}>
              <NotificationPrefs
                user={user}
                onUpdate={updateUserPreferences}
              />
              <RecentActivity notices={notices} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserNoticesPage;
