import mongoose from "mongoose";
import TodoRoutes from "./Todos/routes";

// Lab 6 routes: lets the Labs page (and the grader) see whether the server reached MongoDB
export default function Lab6(app) {
  const getStatus = (req, res) => {
    const configured = Boolean(process.env.DATABASE_CONNECTION_STRING);
    // readyState 1 means Mongoose has an open connection
    const connected = mongoose.connection.readyState === 1;
    const status: Record<string, unknown> = {
      mongo: connected,
      connectionStringConfigured: configured,
      database: connected ? mongoose.connection.name : null,
    };
    if (!configured) {
      status.note = "DATABASE_CONNECTION_STRING not set; using the local fallback";
    }
    res.json(status);
  };
  app.get("/lab6/status", getStatus);
  TodoRoutes(app);
}
