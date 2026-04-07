import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar          from '../../components/common/Sidebar';
import StatsGrid        from '../../components/admin/StatsGrid';
import ChannelPerformance from '../../components/admin/ChannelPerformance';
import DeliveryLog      from '../../components/admin/DeliveryLog';
import NoticeCard       from '../../components/common/NoticeCard';
import NoticeModal      from '../../components/common/NoticeModal';
import { Spinner, EmptyState } from '../../components/common/UI';
import useDashboardStats from '../../hooks/useDashboardStats';
import useNotices        from '../../hooks/useNotices';


const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const [selectedNotice, setSelectedNotice] = React.useState(null);
  const { stats, loading: statsLoading } = useDashboardStats();
  const { notices, loading: noticesLoading, resendNotice } = useNotices({ page: 1 });

  const deliveryLogs = notices
    .flatMap(n => (n.deliveryLog || []).slice(0, 2).map(l => ({ ...l, noticeTitle: n.title })))
    .slice(0, 8);

  const isLoading = statsLoading || noticesLoading;

  return (
    <div className="app-shell">
      <NoticeModal notice={selectedNotice} onClose={() => setSelectedNotice(null)} />
      <Sidebar />
      <div className="main-content">

        {/* Topbar */}
        <div className="topbar">
          <h1>Dashboard</h1>
          <div className="topbar-actions">
            <div className="search-box">
              <span>🔍</span>
              <input placeholder="Search notices..." readOnly
                onClick={() => navigate('/admin/notices')} />
            </div>
            <button className="btn" onClick={() => navigate('/admin/notices')}>View All</button>
            <button className="btn btn-primary" onClick={() => navigate('/admin/compose')}>+ New Notice</button>
          </div>
        </div>

        <div className="page">
          {isLoading ? (
            <Spinner text="Loading dashboard..." />
          ) : (
            <>
              {/* Stats */}
              <StatsGrid stats={stats} />

              <div className="two-col">

                {/* Left */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

                  {/* Recent notices */}
                  <div className="card">
                    <div className="card-header">
                      Recent Notices
                      <button className="btn btn-sm" onClick={() => navigate('/admin/notices')}>
                        View all →
                      </button>
                    </div>
                    {notices.length === 0 ? (
                      <EmptyState title="No notices yet" subtitle="Compose your first notice." />
                    ) : (
                      notices.slice(0, 5).map(n => (
                        <NoticeCard key={n._id} notice={n} isAdmin onResend={resendNotice}
                          onClick={(notice) => setSelectedNotice(notice)} />
                      ))
                    )}
                  </div>

                  {/* Delivery log */}
                  <DeliveryLog logs={deliveryLogs} />
                </div>

                {/* Right */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

                  {/* Quick actions */}
                  <div className="card">
                    <div className="card-header">Quick Actions</div>
                    <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <button className="btn btn-primary" style={{ width: '100%' }}
                        onClick={() => navigate('/admin/compose')}>
                        ✏️ Compose New Notice
                      </button>
                      <button className="btn" style={{ width: '100%' }}
                        onClick={() => navigate('/admin/recipients')}>
                        👥 Manage Recipients
                      </button>
                      <button className="btn" style={{ width: '100%' }}
                        onClick={() => navigate('/admin/groups')}>
                        🗂️ Manage Groups
                      </button>
                    </div>
                  </div>

                  {/* Channel performance */}
                  <ChannelPerformance stats={stats} />

                  {/* Recipient groups summary */}
                  <div className="card">
                    <div className="card-header">
                    Notification Channels
                    </div>
                    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                      {[
                        { icon: '✉️',  label: 'Email Notifications', sub: 'Active',           color: 'var(--primary)',  bg: 'rgba(99,102,241,0.1)' },
                        { icon: '💬', label: 'WhatsApp Messenger',   sub: 'Twilio Gateway',  color: 'var(--secondary)', bg: 'rgba(16,185,129,0.1)' },
                        { icon: '🌐', label: 'Student Portal',       sub: 'Real-time Feed',  color: 'var(--teal-400)', bg: 'rgba(29,158,117,0.1)' },
                      ].map(ch => (
                        <div key={ch.label} style={{
                          display: 'flex', alignItems: 'center', gap: 14,
                          padding: '12px 16px', borderRadius: 'var(--radius-md)',
                          background: ch.bg, border: `1px solid ${ch.color}30`,
                          position: 'relative', overflow: 'hidden'
                        }}>
                          <div style={{ 
                            position: 'absolute', right: -10, top: -10, width: 40, height: 40, 
                            background: ch.color, filter: 'blur(30px)', opacity: 0.2 
                          }} />
                          <span style={{ fontSize: 20 }}>{ch.icon}</span>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{ch.label}</div>
                            <div style={{ fontSize: 11, color: ch.color, fontWeight: 500, opacity: 0.8 }}>{ch.sub}</div>
                          </div>
                          <div style={{ width: 8, height: 8, borderRadius: '50%', background: ch.color, boxShadow: `0 0 10px ${ch.color}` }} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;