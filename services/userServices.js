import User from "../database/user.js";
export const getAllUsersService = async () => {
  return await User.find();
};

export const createUserService = async (userData) => {
  return await User.create(userData);
};
export const singleUserService = async (userId) => {
  return await User.findById(userId);
};

export const editUserService = async (userId, userData) => {
  return await User.findByIdAndUpdate(userId, userData, {new:true, runValidators:true})
}

export const deleteUserService = async (userId) => {
  return await User.findByIdAndDelete(userId);
};