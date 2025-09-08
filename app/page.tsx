"use client";

import { useState } from "react";
import "./../app/app.css";

interface Todo {
  id: string;
  content: string;
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  function createTodo() {
    const content = window.prompt("Todo content");
    if (content) {
      const newTodo: Todo = {
        id: Date.now().toString(),
        content: content,
      };
      setTodos([...todos, newTodo]);
    }
  }

  function deleteTodo(id: string) {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  return (
    <main>
      <h1>My Frontend-Only Todos</h1>
      <button onClick={createTodo}>+ new</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.content}
            <button 
              onClick={() => deleteTodo(todo.id)}
              style={{ marginLeft: '10px', fontSize: '12px' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <div>
        🎉 Frontend-only Next.js app successfully hosted on AWS Amplify!
        <br />
        <small>Note: This is now a static frontend without backend. Todos are stored locally only.</small>
      </div>
    </main>
  );
}
