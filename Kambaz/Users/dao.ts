import model from "./model";
import { v4 as uuidv4 } from "uuid";

// Same function names as Chapter 5; now each one returns a promise from MongoDB
export default function UsersDao() {
  const findAllUsers = () => model.find();
  const findUserById = (userId) => model.findById(userId);
  const findUserByUsername = (username) => model.findOne({ username: username });
  const findUserByCredentials = (username, password) =>
    model.findOne({ username, password });
  // A predicate object: only users whose role matches are returned
  const findUsersByRole = (role) => model.find({ role });
  // Case-insensitive partial match on first OR last name ("thor" finds "Thor")
  const findUsersByPartialName = (partialName) => {
    // Escape characters like ( or * so typed text is matched literally, not as a pattern
    const escaped = String(partialName).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escaped, "i");
    return model.find({
      $or: [{ firstName: { $regex: regex } }, { lastName: { $regex: regex } }],
    });
  };
  const updateUser = (userId, user) => {
    // MongoDB refuses an update that touches _id, so leave it out of $set
    const { _id, ...updates } = user;
    return model.updateOne({ _id: userId }, { $set: updates });
  };
  const deleteUser = (userId) => model.deleteOne({ _id: userId });
  const createUser = (user) => {
    const newUser = { ...user, _id: uuidv4() };
    return model.create(newUser);
  };
  return {
    createUser,
    findAllUsers,
    findUserById,
    findUserByUsername,
    findUserByCredentials,
    findUsersByRole,
    findUsersByPartialName,
    updateUser,
    deleteUser,
  };
}
