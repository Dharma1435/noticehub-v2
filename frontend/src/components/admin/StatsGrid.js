import React from 'react';
import { StatCard } from '../common/UI';

// ─── Admin Dashboard Stats Grid ───────────────────────────────
const StatsGrid = ({ stats }) => {
  if (!stats) return null;

  const emailPct = stats.emailDelivered + stats.emailFailed > 0
    ? Math.round((stats.emailDelivered / (stats.emailDelivered + stats.emailFailed)) * 100)
    : 0;

  const waPct = stats.waDelivered + stats.waFailed > 0
    ? Math.round((stats.waDelivered / (stats.waDelivered + stats.waFailed)) * 100)
    : 0;

  return (
    <div className="stats-grid">
      <StatCard
        label="Total Notices"
        value={stats.total}
        sub={`✅ ${stats.sent} sent`}
        color="var(--teal-400)"
      />
      <StatCard
        label="Emails Delivered"
        value={stats.emailDelivered}
        sub={`${emailPct}% success rate`}
        color="var(--blue-400)"
      />
      <StatCard
        label="WhatsApp Delivered"
        value={stats.waDelivered}
        sub={`${waPct}% success rate`}
        color="var(--green-400)"
      />
      <StatCard
        label="Scheduled"
        value={stats.pending}
        sub="⏰ Awaiting dispatch"
        color="var(--amber-400)"
      />
    </div>
  );
};

export default StatsGrid;
