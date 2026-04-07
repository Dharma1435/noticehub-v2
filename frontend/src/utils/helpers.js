import { formatDistanceToNow, format } from 'date-fns';

// ─── Get initials from full name ──────────────────────────────
export const getInitials = (name = '') =>
  name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

// ─── Format date as relative time ────────────────────────────
export const timeAgo = (date) =>
  formatDistanceToNow(new Date(date), { addSuffix: true });

// ─── Format date as readable string ──────────────────────────
export const formatDate = (date) =>
  format(new Date(date), 'dd MMM yyyy, hh:mm a');

// ─── Category icon map ────────────────────────────────────────
export const CATEGORY_ICON = {
  urgent:    '🚨',
  academic:  '🎓',
  event:     '🎉',
  placement: '💼',
  reminder:  '📚',
  general:   '📢',
};

// ─── Category background color map ───────────────────────────
export const CATEGORY_BG = {
  urgent:    '#FAECE7',
  academic:  '#E6F1FB',
  event:     '#E1F5EE',
  placement: '#EAF3DE',
  reminder:  '#FAEEDA',
  general:   '#F1EFE8',
};

// ─── Channel display config ───────────────────────────────────
export const CHANNEL_CONFIG = [
  { key: 'email',    icon: '✉️',  label: 'Email',    activeClass: 'active-email'    },
  { key: 'whatsapp', icon: '💬', label: 'WhatsApp', activeClass: 'active-whatsapp' },
  { key: 'portal',   icon: '🌐', label: 'Portal',   activeClass: 'active-portal'   },
];
