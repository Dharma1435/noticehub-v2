const groupService = require('../services/groupService');

// ─── GET /api/groups ──────────────────────────────────────────
const getAllGroups = async (req, res) => {
  try {
    const groups = await groupService.getAllGroups();
    res.status(200).json(groups);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── GET /api/groups/:id ──────────────────────────────────────
const getGroupById = async (req, res) => {
  try {
    const group = await groupService.getGroupById(req.params.id);
    res.status(200).json(group);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

// ─── POST /api/groups ─────────────────────────────────────────
const createGroup = async (req, res) => {
  try {
    const { name, description, members } = req.body;
    const group = await groupService.createGroup({
      name,
      description,
      members,
      createdBy: req.user._id,
    });
    res.status(201).json(group);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── PATCH /api/groups/:id/members ───────────────────────────
const updateGroupMembers = async (req, res) => {
  try {
    const group = await groupService.updateGroupMembers(req.params.id, req.body);
    res.status(200).json(group);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── DELETE /api/groups/:id ───────────────────────────────────
const deleteGroup = async (req, res) => {
  try {
    const result = await groupService.deleteGroup(req.params.id);
    res.status(200).json(result);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

const getPublicGroups = async (req, res) => {
  try {
    const groups = await groupService.getPublicGroups();
    res.status(200).json(groups);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllGroups, getGroupById, getPublicGroups, createGroup, updateGroupMembers, deleteGroup };
