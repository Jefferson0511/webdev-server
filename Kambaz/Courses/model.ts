import mongoose from "mongoose";
import schema from "./schema";
// "CourseModel" is the name enrollments will ref in Batch 5
const model = mongoose.model("CourseModel", schema);
export default model;
