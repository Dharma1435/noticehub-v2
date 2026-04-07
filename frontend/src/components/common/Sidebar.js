import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { getInitials } from '../../utils/helpers';

const ADMIN_NAV = [
  { section: 'Main', links: [
    { to: '/admin',          label: 'Dashboard',     icon: '📋', exact: true },
    { to: '/admin/notices',  label: 'All Notices',   icon: '📢' },
    { to: '/admin/compose',  label: 'Compose',       icon: '✏️'  },
  ]},
  { section: 'Channels', links: [
    { to: '/admin/logs/email',    label: 'Email Logs',    icon: '✉️'  },
    { to: '/admin/logs/whatsapp', label: 'WhatsApp Logs', icon: '💬' },
  ]},
  { section: 'Manage', links: [
    { to: '/admin/recipients', label: 'Recipients', icon: '👥' },
    { to: '/admin/groups',     label: 'Groups',     icon: '🗂️' },
  ]},
];

const STAFF_NAV = [
  { section: 'Main', links: [
    { to: '/admin',          label: 'Dashboard',     icon: '📋', exact: true },
    { to: '/admin/notices',  label: 'All Notices',   icon: '📢' },
    { to: '/admin/compose',  label: 'Compose',       icon: '✏️'  },
  ]},
  { section: 'Account', links: [
    { to: '/profile', label: 'My Profile', icon: '👤' },
  ]},
];

const STUDENT_NAV = [
  { section: 'Menu', links: [
    { to: '/notices',       label: 'All Notices',   icon: '📢', exact: true },
    { to: '/notices/saved', label: 'Saved',         icon: '📌' },
    { to: '/notifications', label: 'Notifications', icon: '🔔' },
  ]},
  { section: 'Categories', links: [
    { to: '/notices?category=academic',  label: 'Academic',  icon: '🎓' },
    { to: '/notices?category=event',     label: 'Events',    icon: '🎉' },
    { to: '/notices?category=placement', label: 'Placement', icon: '💼' },
    { to: '/notices?category=urgent',    label: 'Urgent',    icon: '🚨' },
  ]},
  { section: 'Account', links: [
    { to: '/profile',  label: 'My Profile', icon: '👤' },
    { to: '/settings', label: 'Settings',   icon: '⚙️' },
  ]},
];

const Sidebar = ({ unreadCount = 0 }) => {
  const { user, logout } = useAuth();
  const navigate         = useNavigate();
  const location         = useLocation();

  const isAdmin = user?.role === 'admin';
  const isStaff = user?.role === 'staff';
  const navConfig = isAdmin ? ADMIN_NAV : isStaff ? STAFF_NAV : STUDENT_NAV;

  const portalLabel = isAdmin
    ? 'Admin Panel'
    : isStaff
      ? 'Staff Portal'
      : 'Student Portal';

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>NoticeHub</h2>
        <span>{portalLabel}</span>
      </div>

      <nav className="sidebar-nav">
        {navConfig.map((section) => (
          <div key={section.section}>
            <div className="nav-section-label">{section.section}</div>
            {section.links.map((link) => {
              const currentPathAndSearch = location.pathname + location.search;
              let isCurrentlyActive = false;
              if (link.to.includes('?')) {
                isCurrentlyActive = currentPathAndSearch === link.to;
              } else if (link.exact) {
                isCurrentlyActive = location.pathname === link.to && (location.search === '' || location.search === '?category=all');
              } else {
                isCurrentlyActive = location.pathname.startsWith(link.to);
              }

              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.exact}
                  className={`nav-link${isCurrentlyActive ? ' active' : ''}`}
                >
                <span style={{ fontSize: 18, opacity: isCurrentlyActive ? 1 : 0.7 }}>{link.icon}</span>
                <span style={{ fontWeight: isCurrentlyActive ? 600 : 400 }}>{link.label}</span>
                {link.label === 'All Notices' && unreadCount > 0 && (
                  <span className="nav-badge">{unreadCount}</span>
                )}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-pill">
          <div className="avatar">{getInitials(user?.name)}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user?.name}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-hint)' }}>
              {user?.department || user?.role}
            </div>
          </div>
          <button
            onClick={() => { logout(); navigate('/login'); }}
            title="Logout"
            style={{ background: 'none', border: 'none', fontSize: 16, cursor: 'pointer', color: 'var(--text-hint)', transition: 'color 0.2s' }}
            onMouseOver={(e) => e.target.style.color = 'var(--cat-urgent)'}
            onMouseOut={(e) => e.target.style.color = 'var(--text-hint)'}
          >
            🚪
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;