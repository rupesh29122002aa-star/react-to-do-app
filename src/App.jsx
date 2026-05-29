import { useState } from "react"
import "./App.css"
import Header from "./components/Header"
import ToDoList from "./components/ToDoList"

function App() {

  const [todos, setTodos] = useState([])
  const [input, setInput] = useState("")
  const [editId, setEditId] = useState(null)

  // Add / Update Task
  const addTodo = () => {

    if (input.trim() === "") return

    if (editId) {

      setTodos(
        todos.map((todo) =>
          todo.id === editId
            ? { ...todo, text: input }
            : todo
        )
      )

      setEditId(null)

    } else {

      const newTodo = {
        id: Date.now(),
        text: input,
        completed: false
      }

      setTodos([...todos, newTodo])
    }

    setInput("")
  }

  // Toggle Complete
  const toggleComplete = (id) => {

    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )

  }

  // Delete Task
  const deleteTodo = (id) => {

    setTodos(
      todos.filter((todo) => todo.id !== id)
    )

  }

  // Edit Task
  const editTodo = (todo) => {

    setInput(todo.text)
    setEditId(todo.id)

  }

  return (
    <div className="container">

      <Header />

      <input
        type="text"
        placeholder="Enter task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={addTodo}>
        {editId ? "Update Task" : "Add Task"}
      </button>

      <ToDoList
        todos={todos}
        toggleComplete={toggleComplete}
        deleteTodo={deleteTodo}
        editTodo={editTodo}
      />

    </div>
  )
}

export default App