import model from "./model";
// Importing the models registers "CourseModel" and "UserModel", which populate() needs
import "../Courses/model";
import "../Users/model";

export default function EnrollmentsDao() {
  // Used by the client's Session to know who is enrolled where
  function findAllEnrollments() {
    return model.find();
  }
  // populate swaps each stored course id for the full course document
  async function findCoursesForUser(userId) {
    const enrollments = await model.find({ user: userId }).populate("course");
    // A deleted course leaves null behind; skip those
    return enrollments.map((enrollment) => enrollment.course).filter(Boolean);
  }
  async function findUsersForCourse(courseId) {
    const enrollments = await model.find({ course: courseId }).populate("user");
    return enrollments.map((enrollment) => enrollment.user).filter(Boolean);
  }
  async function enrollUserInCourse(userId, courseId) {
    // The id "user-course" makes each pair unique; enrolling twice returns the existing one
    const _id = `${userId}-${courseId}`;
    const existing = await model.findById(_id);
    if (existing) return existing;
    return model.create({ _id, user: userId, course: courseId });
  }
  function unenrollUserFromCourse(user, course) {
    return model.deleteOne({ user, course });
  }
  // When a course is deleted, its enrollments would otherwise point at nothing
  function unenrollAllUsersFromCourse(courseId) {
    return model.deleteMany({ course: courseId });
  }
  return {
    findAllEnrollments,
    findCoursesForUser,
    findUsersForCourse,
    enrollUserInCourse,
    unenrollUserFromCourse,
    unenrollAllUsersFromCourse,
  };
}
