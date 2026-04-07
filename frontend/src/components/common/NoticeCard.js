import React from 'react';
import { timeAgo } from '../../utils/helpers';

const CATEGORY_ICONS = {
  urgent:    '🚨',
  academic:  '🎓',
  event:     '🎉',
  placement: '💼',
  reminder:  '⏰',
  general:   '📢'
};

const NoticeCard = ({ notice, isAdmin = false, onSave, onResend, onClick }) => {
  const isUnread = !isAdmin && !notice.isRead;
  const isUrgent = notice.category === 'urgent';

  return (
    <div
      className={`notice-item${isUrgent ? ' urgent' : ''}${isUnread ? ' unread' : ''}`}
      onClick={() => onClick && onClick(notice)}
      style={{ 
        position: 'relative',
        display: 'flex',
        gap: 16,
        padding: '20px',
        borderLeft: isUrgent ? '4px solid var(--cat-urgent)' : isUnread ? '4px solid var(--primary)' : '4px solid transparent',
        background: isUnread ? 'rgba(255, 255, 255, 0.02)' : 'transparent'
      }}
    >
      <div 
        className="notice-icon" 
        style={{ 
          background: `var(--cat-${notice.category})15`,
          border: `1px solid var(--cat-${notice.category})30`,
          fontSize: 20
        }}
      >
        {CATEGORY_ICONS[notice.category] || '📢'}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 8 }}>
          <h3 style={{ 
            fontSize: 16, 
            fontWeight: 600, 
            color: isUnread ? '#fff' : 'var(--text)',
            lineHeight: 1.4
          }}>
            {notice.title}
          </h3>
          <span style={{ fontSize: 11, color: 'var(--text-hint)', whiteSpace: 'nowrap' }}>
            {timeAgo(notice.createdAt)}
          </span>
        </div>

        <p style={{ 
          fontSize: 14, 
          color: 'var(--text-muted)', 
          lineHeight: 1.6,
          marginBottom: 14,
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
        }}>
          {notice.body}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span className={`badge`} style={{ 
            background: `var(--cat-${notice.category})20`, 
            color: `var(--cat-${notice.category})`,
            border: `1px solid var(--cat-${notice.category})30`,
            padding: '2px 10px',
            fontSize: 10,
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            {notice.category}
          </span>
          
          <div style={{ display: 'flex', gap: 6, opacity: 0.7 }}>
            {notice.channels?.email && <span title="Sent via Email">✉️</span>}
            {notice.channels?.whatsapp && <span title="Sent via WhatsApp">💬</span>}
            {notice.channels?.portal && <span title="Available on Portal">🌐</span>}
          </div>

          <div style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
            {!isAdmin && onSave && (
              <button
                onClick={(e) => { e.stopPropagation(); onSave(notice._id); }}
                className="btn btn-sm"
                style={{ 
                  background: notice.isSaved ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                  borderColor: notice.isSaved ? 'var(--primary)' : 'var(--glass-border)',
                  color: notice.isSaved ? '#fff' : 'var(--text-muted)'
                }}
              >
                {notice.isSaved ? '📌 Saved' : '📌 Save'}
              </button>
            )}
            
            {isAdmin && onResend && (
              <button
                onClick={(e) => { e.stopPropagation(); onResend(notice._id); }}
                className="btn btn-primary btn-sm"
              >
                Resend Notice
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoticeCard;
