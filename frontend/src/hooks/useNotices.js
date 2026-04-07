import { useState, useEffect, useCallback } from 'react';
import noticeService from '../services/noticeService';
import useAuth from './useAuth';
import toast from 'react-hot-toast';

// ─── Hook: manage notice list state + fetching ────────────────
const useNotices = ({ category = 'all', status = 'all', page = 1 } = {}) => {
  const { user } = useAuth();
  const [notices,  setNotices]  = useState([]);
  const [total,    setTotal]    = useState(0);
  const [pages,    setPages]    = useState(1);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  const fetchNotices = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await noticeService.getAllNotices({ category, status, page });
      
      // Map notices to include isRead and isSaved flags for the UI
      const mapped = data.notices.map(n => ({
        ...n,
        isRead: n.readBy?.includes(user?._id),
        isSaved: n.savedBy?.includes(user?._id)
      }));

      setNotices(mapped);
      setTotal(data.total);
      setPages(data.pages);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load notices');
      toast.error('Failed to load notices');
    } finally {
      setLoading(false);
    }
  }, [category, status, page, user?._id]);

  useEffect(() => {
    fetchNotices();
  }, [fetchNotices]);

  // ─── Resend a notice ────────────────────────────────────────
  const resendNotice = async (noticeId) => {
    try {
      await noticeService.resendNotice(noticeId);
      toast.success('Notice resent successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Resend failed');
    }
  };

  // ─── Toggle save notice ─────────────────────────────────────
  const toggleSave = async (noticeId) => {
    try {
      const result = await noticeService.toggleSaveNotice(noticeId);
      // Update local state
      setNotices((prev) =>
        prev.map((n) =>
          n._id === noticeId ? { ...n, isSaved: result.saved } : n
        )
      );
      toast.success(result.saved ? 'Notice saved!' : 'Removed from saved');
      return result;
    } catch (err) {
      toast.error('Failed to update saved status');
    }
  };

  // ─── Mark notice as read in local state + Backend Persistence ───
  const markAsRead = async (noticeId) => {
    // 1. Update local state immediately for UI snappiness
    setNotices((prev) =>
      prev.map((n) => (n._id === noticeId ? { ...n, isRead: true } : n))
    );
    
    // 2. Persist to backend
    try {
      await noticeService.markAsRead(noticeId);
    } catch (err) {
      console.error('Failed to sync read status:', err);
    }
  };

  return {
    notices,
    total,
    pages,
    loading,
    error,
    refetch: fetchNotices,
    resendNotice,
    toggleSave,
    markAsRead,
  };
};

export default useNotices;
