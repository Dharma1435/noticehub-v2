import React, { useState, useEffect } from 'react';
import Sidebar    from '../components/common/Sidebar';
import NoticeCard from '../components/common/NoticeCard';
import { Spinner, EmptyState } from '../components/common/UI';
import noticeService from '../services/noticeService';
import toast from 'react-hot-toast';

const SavedNoticesPage = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search,  setSearch]  = useState('');

  useEffect(() => {
    const fetchSaved = async () => {
      setLoading(true);
      try {
        const data = await noticeService.getSavedNotices();
        setNotices(data.notices);
      } catch {
        toast.error('Failed to load saved notices');
      } finally {
        setLoading(false);
      }
    };
    fetchSaved();
  }, []);

  const handleUnsave = async (noticeId) => {
    try {
      await noticeService.toggleSaveNotice(noticeId);
      setNotices(prev => prev.filter(n => n._id !== noticeId));
      toast.success('Removed from saved');
    } catch {
      toast.error('Failed to remove');
    }
  };

  const filtered = notices.filter(n =>
    n.title?.toLowerCase().includes(search.toLowerCase()) ||
    n.body?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <div className="topbar">
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h1 style={{ fontSize: 32, marginBottom: 4 }}>Saved Archive</h1>
            <p style={{ fontSize: 13, color: 'var(--text-hint)' }}>Quick access to your pinned institutional updates.</p>
          </div>
          <div className="topbar-actions">
            <div className="search-box" style={{ width: 280 }}>
              <span>🔍</span>
              <input placeholder="Search your archive..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
        </div>
        <div className="page" style={{ padding: '0 40px 40px' }}>
          <div style={{ 
            display: 'flex', alignItems: 'center', gap: 16, padding: '20px 24px', 
            background: 'rgba(99, 102, 241, 0.08)', borderRadius: 20, marginBottom: 32, 
            border: '1px solid rgba(99, 102, 241, 0.2)', position: 'relative', overflow: 'hidden'
          }}>
            <div style={{ 
              position: 'absolute', right: -20, top: -20, width: 60, height: 60, 
              background: 'var(--primary)', filter: 'blur(40px)', opacity: 0.15 
            }} />
            <div style={{ 
              width: 44, height: 44, borderRadius: 12, background: 'rgba(99, 102, 241, 0.15)', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24
            }}>📌</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>{notices.length} Records Pinned</div>
              <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>Notices here remain accessible even after they are archived.</div>
            </div>
          </div>

          <div className="notices-list" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {loading ? (
              <div style={{ padding: 60 }}><Spinner text="Accessing archive..." /></div>
            ) : filtered.length === 0 ? (
              <div className="card" style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 24 }}>
                <EmptyState
                  title={search ? 'No matching records' : 'Archive is empty'}
                  subtitle={search ? 'Try a more general search term' : 'Head to your feed and click the pin icon to save important updates.'}
                />
              </div>
            ) : (
              filtered.map(n => (
                <NoticeCard key={n._id} notice={{ ...n, isSaved: true }} onSave={handleUnsave} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SavedNoticesPage;