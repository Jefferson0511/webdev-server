import model from "./model";
import { v4 as uuidv4 } from "uuid";

// Practice CRUD on a small collection before the Kambaz collections
export default function TodosDao() {
  const findAllTodos = () => model.find();
  const findTodosByCompleted = (completed: boolean) => model.find({ completed });
  const findTodoById = (todoId) => model.findById(todoId);
  const createTodo = (todo) => model.create({ ...todo, _id: uuidv4() });
  const updateTodo = (todoId, todo) => {
    const { _id, ...updates } = todo;
    return model.updateOne({ _id: todoId }, { $set: updates });
  };
  const deleteTodo = (todoId) => model.deleteOne({ _id: todoId });
  return {
    findAllTodos,
    findTodosByCompleted,
    findTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
  };
}
