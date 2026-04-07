import axiosInstance from '../utils/axiosInstance';

// ─── Get all groups ───────────────────────────────────────────
const getAllGroups = async () => {
  const { data } = await axiosInstance.get('/groups');
  return data;
};

// ─── Get a single group by ID ─────────────────────────────────
const getGroupById = async (groupId) => {
  const { data } = await axiosInstance.get(`/groups/${groupId}`);
  return data;
};

// ─── Create a new group (admin) ───────────────────────────────
const createGroup = async (groupData) => {
  const { data } = await axiosInstance.post('/groups', groupData);
  return data;
};

// ─── Add / remove members from group (admin) ─────────────────
const updateGroupMembers = async (groupId, { add, remove }) => {
  const { data } = await axiosInstance.patch(`/groups/${groupId}/members`, { add, remove });
  return data;
};

const getPublicGroups = async () => {
  const { data } = await axiosInstance.get('/groups/public');
  return data;
};

// ─── Delete a group (admin) ───────────────────────────────────
const deleteGroup = async (groupId) => {
  const { data } = await axiosInstance.delete(`/groups/${groupId}`);
  return data;
};

const groupService = { getAllGroups, getGroupById, getPublicGroups, createGroup, updateGroupMembers, deleteGroup };

export default groupService;
