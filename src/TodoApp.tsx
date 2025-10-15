import { useState } from "react";
import type { Todo } from "./types/todo";
import TodoList from "./components/TodoList";
import TodoHeader from "./components/TodoHeader";
import TodoFooter from "./components/TodoFooter";
import "./styles/TodoApp.css";
import { generateNewTodo, toggleTodoById } from "./utils";

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = (text: string) => {
    const newTodo = generateNewTodo(text);
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: number) => {
    setTodos(toggleTodoById(todos, id));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const remainingCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <main className="app-container">
      <section className="app-content">
        <TodoHeader onAdd={addTodo} />

        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />

        {todos.length > 0 && (
          <TodoFooter
            remainingCount={remainingCount}
            completedCount={completedCount}
          />
        )}
      </section>
    </main>
  );
}
