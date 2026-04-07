import { useState, useEffect } from 'react';
import groupService from '../services/groupService';
import toast from 'react-hot-toast';

// ─── Hook: fetch and manage groups ───────────────────────────
const useGroups = () => {
  const [groups,  setGroups]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    const fetchGroups = async () => {
      setLoading(true);
      try {
        const data = await groupService.getAllGroups();
        setGroups(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load groups');
      } finally {
        setLoading(false);
      }
    };

    fetchGroups();
  }, []);

  // ─── Create a new group ─────────────────────────────────────
  const createGroup = async (groupData) => {
    try {
      const newGroup = await groupService.createGroup(groupData);
      setGroups((prev) => [...prev, newGroup]);
      toast.success('Group created!');
      return newGroup;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create group');
    }
  };

  // ─── Delete a group ─────────────────────────────────────────
  const deleteGroup = async (groupId) => {
    try {
      await groupService.deleteGroup(groupId);
      setGroups((prev) => prev.filter((g) => g._id !== groupId));
      toast.success('Group deleted');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete group');
    }
  };

  return { groups, loading, error, createGroup, deleteGroup };
};

export default useGroups;
