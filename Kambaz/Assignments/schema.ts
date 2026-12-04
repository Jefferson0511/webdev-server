import mongoose from "mongoose";
// One course has many assignments, linked by the course foreign key (same shape as modules)
const assignmentSchema = new mongoose.Schema(
  {
    _id: String,
    title: String,
    course: String,
    description: String,
    points: Number,
    // Strings, so the editor's date inputs get "2024-05-13" back unchanged
    due: String,
    available: String,
    until: String,
  },
  { collection: "assignments" },
);
export default assignmentSchema;
