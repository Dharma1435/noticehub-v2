const HeroBanner = ({ user, unreadCount = 0, totalCount = 0, savedCount = 0 }) => (
  <div className="hero-banner">
    <div style={{ position: 'relative', zIndex: 10 }}>
      <div className="hero-greeting">Welcome back 👋</div>
      <div className="hero-name" style={{ color: '#fff', textShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>{user?.name}</div>
      <div className="hero-sub" style={{ opacity: 0.9 }}>
        {user?.department && (
          <span style={{ background: 'rgba(255,255,255,0.15)', padding: '4px 10px', borderRadius: '20px', fontSize: 12, marginRight: 8, border: '1px solid rgba(255,255,255,0.1)' }}>
            {user.department}
          </span>
        )}
        <span style={{ fontSize: 13 }}>
          {user?.semester   && `Semester ${user.semester}`}
          {user?.rollNo     && ` • Roll No: ${user.rollNo}`}
        </span>
      </div>
    </div>

    <div className="hero-stats" style={{ position: 'relative', zIndex: 10 }}>
      {[
        { val: unreadCount, label: 'Unread', color: '#fff' },
        { val: totalCount,  label: 'Total',  color: '#fff' },
        { val: savedCount,  label: 'Saved',  color: '#fff' },
      ].map((s, idx) => (
        <div key={idx} className="hero-stat" style={{ textAlign: 'center', minWidth: 70 }}>
          <div className="hero-stat-val" style={{ fontSize: 32, fontWeight: 800, color: s.color }}>{s.val}</div>
          <div className="hero-stat-label" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.8 }}>{s.label}</div>
        </div>
      ))}
    </div>
  </div>
);

export default HeroBanner;
