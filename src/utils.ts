import type { Todo } from "./types";

export function generateNewTodo(text: string): Todo {
  return {
    id: Date.now(),
    text,
    completed: false,
  };
}


export const toggleTodoById = (todos: Todo[], id: number): Todo[] => {
  return todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
};

