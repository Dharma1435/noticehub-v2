import React, { useState, useEffect } from 'react';
import Sidebar from '../components/common/Sidebar';
import NoticeCard from '../components/common/NoticeCard';
import { Spinner, EmptyState } from '../components/common/UI';
import noticeService from '../services/noticeService';
import toast from 'react-hot-toast';

const NotificationsPage = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUnread = async () => {
    setLoading(true);
    try {
      const data = await noticeService.getUnreadNotices();
      setNotices(data.notices);
    } catch {
      toast.error('Failed to load notifications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUnread();
  }, []);

  const handleMarkAllRead = async () => {
    try {
      await noticeService.markAllAsRead();
      setNotices([]);
      toast.success('All notifications marked as read');
    } catch {
      toast.error('Failed to mark all as read');
    }
  };

  const handleMarkAsRead = async (notice) => {
    // Navigate or just update state for single if backend supports it.
    // Given current implementation, we just open it and mark locally.
    setNotices(notices.filter(n => n._id !== notice._id));
  };


  return (
    <div className="app-shell">
      <Sidebar unreadCount={notices.length} />
      <div className="main-content">
        <div className="topbar">
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h1 style={{ fontSize: 32, marginBottom: 4 }}>Alert Center</h1>
            <p style={{ fontSize: 13, color: 'var(--text-hint)' }}>Critical transmissions and institutional updates.</p>
          </div>
          <div className="topbar-actions">
            {notices.length > 0 && (
              <button className="btn btn-primary" onClick={handleMarkAllRead} style={{ padding: '10px 24px', borderRadius: 12 }}>
                Clear All
              </button>
            )}
          </div>
        </div>
        <div className="page" style={{ padding: '0 40px 40px' }}>
          <div style={{ 
            display: 'flex', alignItems: 'center', gap: 16, padding: '20px 24px', 
            background: 'rgba(29, 158, 117, 0.08)', borderRadius: 20, marginBottom: 32, 
            border: '1px solid rgba(29, 158, 117, 0.2)', position: 'relative', overflow: 'hidden'
          }}>
            <div style={{ 
              position: 'absolute', right: -20, top: -20, width: 60, height: 60, 
              background: 'var(--secondary)', filter: 'blur(40px)', opacity: 0.15 
            }} />
            <div style={{ 
              width: 44, height: 44, borderRadius: 12, background: 'rgba(29, 158, 117, 0.15)', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24
            }}>🔔</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>{notices.length} New Transmissions</div>
              <div style={{ fontSize: 12, color: 'var(--secondary)', fontWeight: 600 }}>Stay synchronized with real-time academic and administrative shifts.</div>
            </div>
          </div>
          
          <div className="notices-list" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {loading ? (
              <div style={{ padding: 60 }}><Spinner text="Synchronizing alerts..." /></div>
            ) : notices.length === 0 ? (
              <div className="card" style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 24 }}>
                <EmptyState
                  title="Zero Alerts Pending"
                  subtitle="Your communication stream is fully synchronized. No new notifications."
                />
              </div>
            ) : (
              notices.map((n) => (
                <NoticeCard 
                  key={n._id} 
                  notice={{ ...n, isRead: false }} 
                  onClick={handleMarkAsRead} 
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
