import EnrollmentsDao from "./dao";
export default function EnrollmentRoutes(app) {
  const dao = EnrollmentsDao();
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
  const findAllEnrollments = async (req, res) => {
    res.json(await dao.findAllEnrollments());
  };
  const enrollUserInCourse = async (req, res) => {
    const userId = resolveUserId(req, res);
    if (!userId) return;
    res.json(await dao.enrollUserInCourse(userId, req.params.cid));
  };
  const unenrollUserFromCourse = async (req, res) => {
    const userId = resolveUserId(req, res);
    if (!userId) return;
    res.json(await dao.unenrollUserFromCourse(userId, req.params.cid));
  };
  app.get("/api/enrollments", findAllEnrollments);
  app.post("/api/users/:uid/courses/:cid", enrollUserInCourse);
  app.delete("/api/users/:uid/courses/:cid", unenrollUserFromCourse);
}
