function ToDoItem({
  todo,
  toggleComplete,
  deleteTodo,
  editTodo
}) {

  return (
    <div>

      <span
        onClick={() => toggleComplete(todo.id)}
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          cursor: "pointer",
          marginRight: "10px"
        }}
      >
        {todo.text}
      </span>

      <button onClick={() => editTodo(todo)}>
        Edit
      </button>

      <button onClick={() => deleteTodo(todo.id)}>
        Delete
      </button>

    </div>
  )
}

export default ToDoItem