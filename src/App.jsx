import { useState } from "react";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

import "./styles/App.css";
import "./styles/TodoForm.css";
import "./styles/TodoList.css";
import "./styles/TodoItem.css";
import "./styles/Responsive.css";

function App() {

  const [todos, setTodos] = useState([]);

  // ADD TODO

  const addTodo = (text) => {

    if (!text.trim()) return;

    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTodos([newTodo, ...todos]);
  };

  // DELETE TODO

  const deleteTodo = (id) => {

    setTodos(
      todos.filter((todo) => todo.id !== id)
    );
  };

  // TOGGLE COMPLETE

  const toggleComplete = (id) => {

    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
            }
          : todo
      )
    );
  };

  return (

    <div className="app">

      <div className="todo-wrapper">

        {/* LEFT SIDE */}

        <div className="stats-panel">

          <h1>🚀 TodoFlow</h1>

          <div className="stats-card">

            <h2>{todos.length}</h2>

            <p>Total Tasks</p>

          </div>

          <div className="stats-card completed-box">

            <h2>
              {
                todos.filter(
                  (todo) => todo.completed
                ).length
              }
            </h2>

            <p>Completed</p>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="main-panel">

          <div className="top-section">

            <TodoForm addTodo={addTodo} />

          </div>

          <div className="list-section">

            <TodoList
              todos={todos}
              deleteTodo={deleteTodo}
              toggleComplete={toggleComplete}
            />

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;+
--