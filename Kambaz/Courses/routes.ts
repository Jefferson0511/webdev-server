import CoursesDao from "./dao";
import EnrollmentsDao from "../Enrollments/dao";

// Courses now come from MongoDB. Enrollments are still the in-memory ones (db)
// until they move to MongoDB too.
export default function CourseRoutes(app, db) {
  const dao = CoursesDao();
  const enrollmentsDao = EnrollmentsDao(db);
  const findAllCourses = async (req, res) => {
    const courses = await dao.findAllCourses();
    res.send(courses);
  };
  const findCourseById = async (req, res) => {
    const course = await dao.findCourseById(req.params.courseId);
    if (!course) {
      res.status(404).json({ message: `Course ${req.params.courseId} not found` });
      return;
    }
    res.json(course);
  };
  const findCoursesForEnrolledUser = async (req, res) => {
    let { userId } = req.params;
    // "current" means whoever is signed in on this browser's session
    if (userId === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return;
      }
      userId = currentUser._id;
    }
    // Temporary: filter the MongoDB courses by the in-memory enrollments
    const courseIds = enrollmentsDao
      .findAllEnrollments()
      .filter((enrollment) => enrollment.user === userId)
      .map((enrollment) => enrollment.course);
    const courses = await dao.findAllCourses();
    res.json(courses.filter((course) => courseIds.includes(course._id)));
  };
  const createCourse = async (req, res) => {
    const newCourse = await dao.createCourse(req.body);
    // The creator is enrolled in the new course (skipped if nobody is signed in)
    const currentUser = req.session["currentUser"];
    if (currentUser) {
      enrollmentsDao.enrollUserInCourse(currentUser._id, newCourse._id);
    }
    res.json(newCourse);
  };
  const deleteCourse = async (req, res) => {
    const { courseId } = req.params;
    enrollmentsDao.unenrollAllUsersFromCourse(courseId);
    const status = await dao.deleteCourse(courseId);
    res.send(status);
  };
  const updateCourse = async (req, res) => {
    const { courseId } = req.params;
    await dao.updateCourse(courseId, req.body);
    // Send back the saved course, since the Dashboard puts the response in its store
    res.json(await dao.findCourseById(courseId));
  };
  app.get("/api/courses", findAllCourses);
  app.post("/api/courses", createCourse);
  app.get("/api/courses/:courseId", findCourseById);
  app.put("/api/courses/:courseId", updateCourse);
  app.delete("/api/courses/:courseId", deleteCourse);
  app.get("/api/users/:userId/courses", findCoursesForEnrolledUser);
}
