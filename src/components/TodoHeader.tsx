import { useState } from "react";

interface TodoHeaderProps {
  onAdd: (text: string) => void;
  title?: string;
}

export default function TodoHeader({ onAdd, title = "My ToDo List" }: TodoHeaderProps) {
  const [inputText, setInputText] = useState("");

  const handleAdd = () => {
    if (inputText.trim()) {
      onAdd(inputText.trim());
      setInputText("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <header className="todo-header">
      <h1 className="app-title">{title}</h1>

      <div className="add-todo-section">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a new todo..."
          className="todo-input"
          aria-label="New todo text"
        />
        <button onClick={handleAdd} className="add-btn">
          Add
        </button>
      </div>
    </header>
  );
}
