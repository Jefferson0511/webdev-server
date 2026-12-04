import mongoose from "mongoose";
const courseSchema = new mongoose.Schema(
  {
    // String ids because modules and enrollments already store "RS101"-style ids
    _id: String,
    name: String,
    number: String,
    credits: Number,
    description: String,
    image: String,
    // Kept as Strings (the book uses Date) so the Dashboard's date input still
    // receives "2023-01-10" instead of a full timestamp
    startDate: String,
    endDate: String,
    department: String,
    // Not in the book's schema, but every course in courses.json has it
    term: String,
  },
  { collection: "courses" },
);
export default courseSchema;
