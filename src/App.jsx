import React, { useContext } from 'react'
import TaskForm from './TaskForm.jsx'
import { useTasks } from './useTasks.js'
import { ThemeContext } from './ThemeContext.jsx'

function App() {
  const { tasks, setTasks } = useTasks()
  const { theme, toggleTheme, themeStyles } = useContext(ThemeContext)

  const addTask = (task) => setTasks([...tasks, task])
  const toggleDone = (id) =>
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    )
  const deleteTask = (id) => setTasks(tasks.filter((task) => task.id !== id))

  return (
    <div style={themeStyles}>
      <h1>🗒️ Personal Task Manager</h1>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>

      <TaskForm onAddTask={addTask} />

      <ul>
        {tasks.length === 0 && <p>No tasks yet. Add one above!</p>}
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              textDecoration: task.done ? 'line-through' : 'none',
              marginTop: '10px',
            }}
          >
            <strong>{task.title}</strong> - {task.priority}
            <br />
            <small>{task.description}</small>
            <br />
            <button onClick={() => toggleDone(task.id)}>
              {task.done ? 'Mark Undone' : 'Mark Done'}
            </button>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
