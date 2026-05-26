function TodoItem({
  todo,
  deleteTodo,
  toggleComplete,
}) {

  return (

    <div className="todo-item">

      <p
        className={
          todo.completed
            ? "completed"
            : ""
        }

        onClick={() =>
          toggleComplete(todo.id)
        }
      >
        {todo.text}
      </p>

      <button
        onClick={() =>
          deleteTodo(todo.id)
        }
      >
        Delete
      </button>

    </div>
  );
}

export default TodoItem;