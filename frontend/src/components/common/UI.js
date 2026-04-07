import React from 'react';

// ─── Loading Spinner ─────────────────────────────────────────
export const Spinner = ({ text = 'Loading...' }) => (
  <div className="loading-screen" style={{ color: 'var(--text-muted)' }}>
    <div className="spinner" style={{ width: 32, height: 32, borderWeight: 3 }} />
    {text && <div style={{ marginTop: 12, fontSize: 13, fontWeight: 500 }}>{text}</div>}
  </div>
);

// ─── Empty State ─────────────────────────────────────────────
export const EmptyState = ({ title = 'Nothing here', subtitle = '' }) => (
  <div className="empty-state" style={{ padding: '60px 40px', border: '1px dashed var(--glass-border)', borderRadius: 20 }}>
    <div style={{ fontSize: 40, marginBottom: 16 }}>📁</div>
    <h3 style={{ color: '#fff', fontSize: 18, marginBottom: 8 }}>{title}</h3>
    {subtitle && <p style={{ color: 'var(--text-hint)', fontSize: 14 }}>{subtitle}</p>}
  </div>
);

// ─── Stat Card ───────────────────────────────────────────────
export const StatCard = ({ label, value, sub, color }) => (
  <div className="stat-card" style={{ 
    padding: '24px', 
    background: 'var(--glass)', 
    border: '1px solid var(--glass-border)',
    borderRadius: 'var(--radius-lg)',
    position: 'relative',
    overflow: 'hidden'
  }}>
    {/* Decorative glow */}
    <div style={{ 
      position: 'absolute', top: -20, right: -20, width: 80, height: 80, 
      background: color, filter: 'blur(50px)', opacity: 0.15 
    }} />
    
    <div className="stat-label" style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-hint)', marginBottom: 8 }}>{label}</div>
    <div className="stat-value" style={{ fontSize: 36, fontWeight: 800, color: '#fff', fontFamily: 'var(--font-display)', marginBottom: 6 }}>{value}</div>
    {sub && <div className="stat-sub" style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 5 }}>{sub}</div>}
  </div>
);

// ─── Filter Chips Bar ─────────────────────────────────────────
export const FilterBar = ({ options, active, onChange }) => (
  <div className="filter-bar" style={{ gap: 10, marginBottom: 24 }}>
    {options.map((opt) => (
      <button
        key={opt.value}
        className={`filter-chip${active === opt.value ? ' active' : ''}`}
        onClick={() => onChange(opt.value)}
        style={{
          padding: '8px 18px',
          fontSize: 13,
          background: active === opt.value ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
          color: active === opt.value ? '#fff' : 'var(--text-muted)',
          borderColor: active === opt.value ? 'var(--primary)' : 'var(--glass-border)',
          fontWeight: active === opt.value ? 600 : 500
        }}
      >
        {opt.label}
      </button>
    ))}
  </div>
);

// ─── Toggle Switch ────────────────────────────────────────────
export const Toggle = ({ isOn, onToggle }) => (
  <button
    onClick={onToggle}
    className={`toggle ${isOn ? 'on' : 'off'}`}
  >
    <div className="toggle-knob" />
  </button>
);
