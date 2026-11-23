import EnrollmentsDao from "./dao";
export default function EnrollmentRoutes(app, db) {
  const dao = EnrollmentsDao(db);
  // "current" in the URL means whoever is signed in on this browser's session
  const resolveUserId = (req, res) => {
    const { uid } = req.params;
    if (uid !== "current") return uid;
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return null;
    }
    return currentUser._id;
  };
  const findAllEnrollments = (req, res) => {
    res.json(dao.findAllEnrollments());
  };
  const enrollUserInCourse = (req, res) => {
    const userId = resolveUserId(req, res);
    if (!userId) return;
    res.json(dao.enrollUserInCourse(userId, req.params.cid));
  };
  const unenrollUserFromCourse = (req, res) => {
    const userId = resolveUserId(req, res);
    if (!userId) return;
    dao.unenrollUserFromCourse(userId, req.params.cid);
    res.sendStatus(200);
  };
  app.get("/api/enrollments", findAllEnrollments);
  app.post("/api/users/:uid/courses/:cid", enrollUserInCourse);
  app.delete("/api/users/:uid/courses/:cid", unenrollUserFromCourse);
}
