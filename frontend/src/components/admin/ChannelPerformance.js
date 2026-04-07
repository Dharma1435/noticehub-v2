import React from 'react';

// ─── Channel delivery performance bars ───────────────────────
const ChannelPerformance = ({ stats }) => {
  if (!stats) return null;

  const channels = [
    {
      icon:  '✉️',
      label: 'Email Dispatch',
      sent:  stats.emailDelivered,
      failed:stats.emailFailed,
      color: 'var(--primary)',
    },
    {
      icon:  '💬',
      label: 'WhatsApp Relay',
      sent:  stats.waDelivered,
      failed:stats.waFailed,
      color: 'var(--secondary)',
    },
  ];

  return (
    <div className="card">
      <div className="card-header">Channel Performance</div>
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {channels.map((ch) => {
          const total = ch.sent + ch.failed;
          const pct   = total > 0 ? Math.round((ch.sent / total) * 100) : 0;

          return (
            <div key={ch.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 10 }}>
                <span style={{ color: '#fff', fontWeight: 600 }}>{ch.icon} {ch.label}</span>
                <span style={{ color: ch.color, fontWeight: 700 }}>{pct}%</span>
              </div>
              <div style={{ height: 10, background: 'rgba(255,255,255,0.05)', borderRadius: 99, overflow: 'hidden', border: '1px solid var(--glass-border)' }}>
                <div style={{ 
                  height: '100%', 
                  width: `${pct}%`, 
                  background: ch.color, 
                  borderRadius: 99, 
                  transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: `0 0 15px ${ch.color}50`
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-hint)', marginTop: 8 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                   <span style={{ width: 6, height: 6, borderRadius: '50%', background: ch.color }} />
                   {ch.sent} delivered
                </span>
                <span>{ch.failed} failed</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ChannelPerformance;
