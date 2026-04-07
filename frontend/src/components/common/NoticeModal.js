import React, { useEffect } from 'react';
import { timeAgo, CATEGORY_ICON, CATEGORY_BG } from '../../utils/helpers';

const NoticeModal = ({ notice, onClose }) => {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (notice) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = 'unset'; };
    }
  }, [notice]);

  if (!notice) return null;

  const isUrgent = notice.category === 'urgent';

  return (
    <div className="modal-overlay" onClick={onClose} style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(2, 6, 23, 0.85)', zIndex: 9999,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20, backdropFilter: 'blur(8px)'
    }}>
      <div className="modal-content" onClick={e => e.stopPropagation()} style={{
        background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 24, padding: 40, width: '100%', maxWidth: 680,
        maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 30px 60px rgba(0,0,0,0.5)', backdropFilter: 'blur(20px)'
      }}>
        
        {/* Header with icon and close button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 30 }}>
          <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
            <div style={{ 
              width: 56, height: 56, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
              background: `var(--cat-${notice.category})20`, border: `1px solid var(--cat-${notice.category})40`
            }}>
              {CATEGORY_ICON[notice.category] || '📢'}
            </div>
            <div>
              <span className={`badge`} style={{ 
                background: `var(--cat-${notice.category})`, color: '#fff', marginBottom: 8, display: 'inline-block',
                fontSize: 10, fontWeight: 700, letterSpacing: '0.05em'
              }}>
                {notice.category.toUpperCase()}
              </span>
              <div style={{ fontSize: 13, color: 'var(--text-hint)' }}>
                {new Date(notice.createdAt).toLocaleString([], { dateStyle: 'full', timeStyle: 'short' })}
              </div>
            </div>
          </div>
          <button onClick={onClose} style={{ 
            background: 'rgba(255,255,255,0.05)', border: 'none', width: 36, height: 36, borderRadius: '50%',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, color: '#fff'
          }}>
            ✕
          </button>
        </div>

        {/* Title */}
        <h2 style={{ fontSize: 28, color: '#fff', marginBottom: 24, lineHeight: 1.3, fontWeight: 700 }}>
          {notice.title}
        </h2>

        {/* Full Body */}
        <div style={{ 
          fontSize: 16, color: 'var(--text-muted)', lineHeight: 1.8, whiteSpace: 'pre-wrap',
          background: 'rgba(255, 255, 255, 0.02)', padding: 24, borderRadius: 16, border: '1px solid var(--glass-border)'
        }}>
          {notice.body}
        </div>

        {/* Footer info (Author/Channels) */}
        <div style={{ marginTop: 30, paddingTop: 20, borderTop: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>
            <span style={{ opacity: 0.7 }}>Sent by:</span> <strong style={{ color: '#fff' }}>{notice.createdBy?.name || 'Administrator'}</strong>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {notice.channels?.email    && <span style={{ fontSize: 20 }} title="Email">✉️</span>}
            {notice.channels?.whatsapp && <span style={{ fontSize: 20 }} title="WhatsApp">💬</span>}
            {notice.channels?.portal   && <span style={{ fontSize: 20 }} title="Portal">🌐</span>}
          </div>
        </div>

      </div>
    </div>
  );
};

export default NoticeModal;
