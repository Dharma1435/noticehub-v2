import React from 'react';

const STATUS_COLOR = {
  delivered: '#10B981', // Emerald
  pending:   '#F59E0B', // Amber
  failed:    '#EF4444', // Red
};

const CHANNEL_ICON = {
  email:    '✉️',
  whatsapp: '💬',
  portal:   '🌐',
};

const DeliveryLog = ({ logs = [] }) => (
  <div className="card">
    <div className="card-header">Recent Transmissions</div>
    {logs.length === 0 ? (
      <div style={{ padding: 24, fontSize: 13, color: 'var(--text-hint)', textAlign: 'center' }}>
        No transmissions recorded yet.
      </div>
    ) : (
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {logs.map((log, i) => (
          <div key={i} className="log-row" style={{ 
            padding: '14px 22px', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: 14,
            background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent'
          }}>
            <div
              className="log-dot"
              style={{ background: STATUS_COLOR[log.status] || '#888', boxShadow: `0 0 10px ${STATUS_COLOR[log.status]}50` }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 14, color: '#fff' }}>
                {log.name || 'Recipient'}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-hint)', marginTop: 2 }}>
                {log.noticeTitle || 'Notice Content'}
              </div>
            </div>
            <div style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
              {CHANNEL_ICON[log.channel]}
              <span
                style={{
                  padding: '3px 10px',
                  borderRadius: 99,
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.03em',
                  background: `${STATUS_COLOR[log.status]}20`,
                  color:      STATUS_COLOR[log.status],
                  border:     `1px solid ${STATUS_COLOR[log.status]}40`
                }}
              >
                {log.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default DeliveryLog;
