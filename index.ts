import "dotenv/config";
import express from "express";
import cors from "cors";
import session from "express-session";
import mongoose from "mongoose";
import Hello from "./Hello";
import Lab5 from "./Lab5/index";
import Lab6 from "./Lab6/index";
import UserRoutes from "./Kambaz/Users/routes";
import CourseRoutes from "./Kambaz/Courses/routes";
import ModuleRoutes from "./Kambaz/Modules/routes";
import AssignmentRoutes from "./Kambaz/Assignments/routes";
import EnrollmentRoutes from "./Kambaz/Enrollments/routes";
// Local MongoDB in development; Render sets this to the Atlas URI
const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz";
// If the database is down, log it and keep serving, so /lab6/status can report mongo: false.
// Mongoose queues queries until the connection is open, so routes can run right away.
mongoose
  .connect(CONNECTION_STRING)
  .then(() => console.log(`MongoDB connected: ${mongoose.connection.name}`))
  .catch((error) => console.error("MongoDB connection failed:", error.message));
const app = express();
// Cookies need credentials: true and one exact origin (the * wildcard is rejected)
app.use(
  cors({
    credentials: true,
    origin: process.env.CLIENT_URL || "http://localhost:3000",
  }),
);
const sessionOptions: session.SessionOptions = {
  secret: process.env.SESSION_SECRET || "kambaz",
  resave: false,
  saveUninitialized: false,
};
// On Render the client is on another domain, so the cookie must be secure and cross-site
if (process.env.SERVER_ENV !== "development") {
  sessionOptions.proxy = true;
  sessionOptions.cookie = {
    sameSite: "none",
    secure: true,
  };
}
app.use(session(sessionOptions));
// Parse JSON request bodies into req.body
app.use(express.json());
// Every Kambaz route now reads and writes MongoDB, so none of them take a db argument
UserRoutes(app);
CourseRoutes(app);
ModuleRoutes(app);
AssignmentRoutes(app);
EnrollmentRoutes(app);
Lab5(app);
Lab6(app);
Hello(app);
// Render sets PORT; locally we fall back to 4000
app.listen(process.env.PORT || 4000);
