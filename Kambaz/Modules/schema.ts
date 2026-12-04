import mongoose from "mongoose";
// Modules keep their own collection with a course foreign key (one course, many modules).
// Lessons are small, so they stay embedded inside each module, as in modules.json.
const schema = new mongoose.Schema(
  {
    _id: String,
    name: String,
    description: String,
    course: String,
    lessons: [{ _id: String, name: String, description: String, module: String }],
  },
  { collection: "modules" },
);
export default schema;
