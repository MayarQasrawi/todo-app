import { useState } from 'react';
import type { Todo } from './types/todo';
import TodoList from './components/TodoList';
import './styles/TodoApp.css';
import { generateNewTodo, toggleTodoById } from './utils';

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState('');

  const addTodo = () => {
    if (inputText.trim()) {
      const newTodo = generateNewTodo(inputText.trim());
      setTodos([...todos, newTodo]);
      setInputText('');
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(
      toggleTodoById(todos, id)
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const remainingCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <main className="app-container">
      <section className="app-content">
        <h1 className="app-title">My ToDo List</h1>

        <div className="add-todo-section">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTodo()}
            placeholder="Add a new todo..."
            className="todo-input"
            aria-label="New todo text"
          />
          <button onClick={addTodo} className="add-btn">
            Add
          </button>
        </div>

        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />

        {todos.length > 0 && (
          <footer className="stats">
            <span className="stats-number">{remainingCount}</span> remaining •{' '}
            <span className="stats-number">{completedCount}</span> completed
          </footer>
        )}
      </section>
    </main>
  );
}
