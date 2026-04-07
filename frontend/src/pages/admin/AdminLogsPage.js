import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import NoticeCard from '../../components/common/NoticeCard';
import NoticeModal from '../../components/common/NoticeModal';
import useNotices from '../../hooks/useNotices';
import { Spinner, EmptyState } from '../../components/common/UI';

const CHANNEL_ICONS = {
  email: '✉️',
  whatsapp: '💬',
};

const AdminLogsPage = () => {
  const { channel } = useParams(); // 'email' or 'whatsapp'
  const navigate = useNavigate();
  const [selectedNotice, setSelectedNotice] = React.useState(null);
  const { notices, loading, resendNotice } = useNotices({ page: 1, limit: 100 });

  // Filter notices to only those that used the selected channel
  const filteredNotices = useMemo(() => {
    return notices.filter(n => n.channels && n.channels[channel] === true);
  }, [notices, channel]);

  const channelLabel = channel === 'whatsapp' ? 'WhatsApp' : 'Email';

  return (
    <div className="app-shell">
      <NoticeModal notice={selectedNotice} onClose={() => setSelectedNotice(null)} />
      <Sidebar />
      <div className="main-content">
        <div className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ 
              width: 48, height: 48, borderRadius: 14, background: 'rgba(255,255,255,0.05)', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
              border: '1px solid var(--glass-border)'
            }}>
              {CHANNEL_ICONS[channel]}
            </div>
            <div>
              <h1 style={{ fontSize: 24, marginBottom: 2 }}>{channelLabel} Archive</h1>
              <p style={{ fontSize: 13, color: 'var(--text-hint)' }}>Consolidated history of all {channelLabel} transmissions.</p>
            </div>
          </div>
          <button className="btn" onClick={() => navigate(-1)} style={{ padding: '8px 20px', borderRadius: 12 }}>
            ← Return
          </button>
        </div>

        <div className="page" style={{ padding: '0 40px 40px' }}>
          {loading ? (
            <div style={{ padding: 60 }}><Spinner text={`Accessing ${channelLabel} logs...`} /></div>
          ) : filteredNotices.length === 0 ? (
            <div className="card" style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 24 }}>
              <EmptyState 
                title={`No ${channelLabel} activity recorded`} 
                subtitle={`You haven't initiated any broadcasts using the ${channelLabel} protocol yet.`} 
              />
            </div>
          ) : (
            <div className="notices-list" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {filteredNotices.map((notice) => (
                <NoticeCard 
                  key={notice._id} 
                  notice={notice} 
                  isAdmin={true} 
                  onResend={resendNotice}
                  onClick={(n) => setSelectedNotice(n)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminLogsPage;
