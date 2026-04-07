const Group = require('../models/Group');
const User  = require('../models/User');

// ─── Get all groups ───────────────────────────────────────────
const getAllGroups = async () => {
  const groups = await Group.find().populate('members', 'name email phone');
  return groups;
};

// ─── Get a single group by ID ─────────────────────────────────
const getGroupById = async (groupId) => {
  const group = await Group.findById(groupId).populate('members', 'name email phone');

  if (!group) {
    throw new Error('Group not found');
  }

  return group;
};

const getPublicGroups = async () => {
  const groups = await Group.find().select('_id name description');
  return groups;
};

// ─── Create a new group ───────────────────────────────────────
const createGroup = async ({ name, description, members, createdBy }) => {
  const group = await Group.create({ name, description, members, createdBy });

  // Assign this group to each member
  if (members && members.length > 0) {
    await User.updateMany(
      { _id: { $in: members } },
      { $addToSet: { groups: group._id } }
    );
  }

  return group;
};

// ─── Add / remove members from a group ───────────────────────
const updateGroupMembers = async (groupId, { add = [], remove = [] }) => {
  const group = await Group.findById(groupId);

  if (!group) {
    throw new Error('Group not found');
  }

  // Add new members (deduplicate)
  const currentIds = group.members.map((id) => id.toString());
  const toAdd = add.filter((id) => !currentIds.includes(id.toString()));
  group.members.push(...toAdd);

  // Remove specified members
  group.members = group.members.filter(
    (id) => !remove.map(String).includes(id.toString())
  );

  await group.save();

  // Sync groups array on User documents
  if (toAdd.length > 0) {
    await User.updateMany(
      { _id: { $in: toAdd } },
      { $addToSet: { groups: group._id } }
    );
  }
  if (remove.length > 0) {
    await User.updateMany(
      { _id: { $in: remove } },
      { $pull: { groups: group._id } }
    );
  }

  return group;
};

// ─── Delete a group ───────────────────────────────────────────
const deleteGroup = async (groupId) => {
  const group = await Group.findById(groupId);

  if (!group) {
    throw new Error('Group not found');
  }

  // Remove this group from all member User documents
  await User.updateMany(
    { _id: { $in: group.members } },
    { $pull: { groups: group._id } }
  );

  await group.deleteOne();

  return { message: 'Group deleted successfully' };
};

module.exports = {
  getAllGroups,
  getGroupById,
  getPublicGroups,
  createGroup,
  updateGroupMembers,
  deleteGroup,
};
