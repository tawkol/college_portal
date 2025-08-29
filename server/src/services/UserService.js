import { User } from "../models/index.js";

const getById = async (id, projection) => {
  return await User.findById(id, projection);
};

const update = async (id, updates) => {
  return await User.findByIdAndUpdate(id, updates, { new: true });
};

const getAll = async (filter, projection, options) => {
  const users = await User.find(filter, projection, options);
  const totalUsers = await User.countDocuments(filter);
  return { users, totalUsers };
};

const deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};


export default {
    getById,
    update,
    getAll,
    deleteUser
};