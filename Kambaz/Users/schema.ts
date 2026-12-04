import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
  {
    // String ids so the "123"-style ids in the JSON (and in enrollments) still match
    _id: String,
    username: { type: String, required: true, unique: true },
    // select: false keeps the password out of find/findOne results
    password: { type: String, required: true, select: false },
    firstName: String,
    email: String,
    lastName: String,
    dob: Date,
    role: {
      type: String,
      enum: ["STUDENT", "FACULTY", "ADMIN", "USER", "TA"],
      default: "USER",
    },
    loginId: String,
    section: String,
    // Kept as a String (the book uses Date) so the People table still shows "2020-10-01"
    // instead of a full timestamp
    lastActivity: String,
    totalActivity: String,
  },
  { collection: "users" },
);
export default userSchema;
