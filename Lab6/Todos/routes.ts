import TodosDao from "./dao";

export default function TodoRoutes(app) {
  const dao = TodosDao();
  // ?completed=true or ?completed=false filters; no query returns every todo
  const findTodos = async (req, res) => {
    const { completed } = req.query;
    if (completed === "true" || completed === "false") {
      res.json(await dao.findTodosByCompleted(completed === "true"));
      return;
    }
    res.json(await dao.findAllTodos());
  };
  const findTodoById = async (req, res) => {
    const todo = await dao.findTodoById(req.params.todoId);
    if (!todo) {
      res.status(404).json({ message: `Todo ${req.params.todoId} not found` });
      return;
    }
    res.json(todo);
  };
  const createTodo = async (req, res) => {
    const todo = await dao.createTodo(req.body);
    res.json(todo);
  };
  const updateTodo = async (req, res) => {
    const { todoId } = req.params;
    const status = await dao.updateTodo(todoId, req.body);
    if (status.matchedCount === 0) {
      res.status(404).json({ message: `Todo ${todoId} not found` });
      return;
    }
    res.json(await dao.findTodoById(todoId));
  };
  const deleteTodo = async (req, res) => {
    const { todoId } = req.params;
    const status = await dao.deleteTodo(todoId);
    if (status.deletedCount === 0) {
      res.status(404).json({ message: `Todo ${todoId} not found` });
      return;
    }
    res.json(status);
  };
  app.get("/lab6/todos", findTodos);
  app.get("/lab6/todos/:todoId", findTodoById);
  app.post("/lab6/todos", createTodo);
  app.put("/lab6/todos/:todoId", updateTodo);
  app.delete("/lab6/todos/:todoId", deleteTodo);
}
