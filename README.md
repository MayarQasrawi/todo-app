# 📝 Typed ToDo App

A simple and fully typed **To-Do application** built with **React** and **TypeScript**.  
This project demonstrates component-based structure, state management, and prop typing in TypeScript.

## ✨ Preview

|            Add & View Tasks             |                 Mark as Completed                 |                 Delete Tasks                  |
| :-------------------------------------: | :-----------------------------------------------: | :-------------------------------------------: |
| ![Add Todo](./screenshots/add-todo.gif) | ![Complete Todo](./screenshots/complete-todo.gif) | ![Delete Todo](./screenshots/delete-todo.gif) |

---

## 🚀 Features

- ✅ Add new To-Do items
- ✏️ Mark items as completed
- 🗑️ Delete To-Do items (Bonus feature)
- 💪 Type-safe props and state using TypeScript interfaces
- 🔁 Reusable and modular components

---

## 🧩 Project Structure

```

src/
├── components/
│   ├── TodoApp.tsx
│   ├── TodoItem.tsx
│   └── TodoInput.tsx
├── utils
├── types/
│   └── todo.ts
├── App.tsx
└── main.tsx

```

## 🧱 Technologies Used

- ⚛️ React
- 🟦 TypeScript
- 🎨 CSS
- ⚡ Vite

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/typed-todo-app.git
   cd typed-todo-app
   ```

````

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
````

3. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Visit → [http://localhost:5173](http://localhost:5173)

## 🧠 Key Concepts

### 📘 TypeScript Interfaces

Defining a ToDo type:

```ts
export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}
```

Typing props for components:

```ts
interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}
```

---

### 🔁 State Management Example

```tsx
const [todos, setTodos] = useState<Todo[]>([]);

const addTodo = (text: string) => {
  const newTodo: Todo = { id: Date.now(), text, completed: false };
  setTodos([...todos, newTodo]);
};
```

---

## 🧩 Utility Function Example

Located in `src/utils/todoUtils.ts`:

```ts
export const toggleTodoById = (todos: Todo[], id: number): Todo[] =>
  todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
```

## 🧑‍💻 Author

**Mayar Qasarwa**
Fullstack Developer — exploring React, TypeScript, and modern web technologies.
🔗 [LinkedIn Profile](https://www.linkedin.com/in/mayar-qasarwa-971556219/)

## 🪪 License

This project is licensed under the **MIT License**.
