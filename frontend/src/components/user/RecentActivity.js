import React from 'react';
import { timeAgo } from '../../utils/helpers';

// ─── Recent delivery activity panel for student ───────────────
const RecentActivity = ({ notices = [] }) => (
  <div className="card">
    <div className="card-header">Communication Stream</div>
    {notices.length === 0 ? (
      <div style={{ padding: 24, fontSize: 13, color: 'var(--text-hint)', textAlign: 'center' }}>
        No recent activity.
      </div>
    ) : (
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {notices.slice(0, 6).map((notice, i) => (
          <div
            key={i}
            className="log-row"
            style={{ 
              padding: '12px 20px', 
              borderBottom: i === 5 ? 'none' : '1px solid var(--glass-border)',
              background: !notice.isRead ? 'rgba(99,102,241,0.08)' : 'transparent',
              display: 'flex', alignItems: 'center', gap: 12
            }}
          >
            <div style={{ 
              width: 32, height: 32, borderRadius: 8, background: 'rgba(255,255,255,0.05)', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
              border: '1px solid var(--glass-border)', flexShrink: 0
            }}>
              {notice.channels?.email ? '✉️' : notice.channels?.whatsapp ? '💬' : '🌐'}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 13, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {notice.title}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-hint)', marginTop: 2 }}>
                {notice.channels?.email ? 'Email Relay' : notice.channels?.whatsapp ? 'WhatsApp Alert' : 'Portal Sync'}
              </div>
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {timeAgo(notice.createdAt)}
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default RecentActivity;
