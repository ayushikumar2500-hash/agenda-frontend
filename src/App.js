import { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  // Load all tasks when the page opens
  useEffect(() => {
    fetchTasks();
  }, []);

  function fetchTasks() {
    fetch("http://localhost:8080/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }

  // Create a new task
  function createTask() {
    if (newTaskTitle.trim() === "") return;
    fetch("http://localhost:8080/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTaskTitle, completed: false }),
    })
      .then((res) => res.json())
      .then(() => {
        setNewTaskTitle("");
        fetchTasks();
      });
  }

  // Toggle completed
  function toggleTask(task) {
    fetch("http://localhost:8080/tasks/" + task.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: task.title, completed: !task.completed }),
    }).then(() => fetchTasks());
  }

  // Delete a task
  function deleteTask(id) {
    fetch("http://localhost:8080/tasks/" + id, {
      method: "DELETE",
    }).then(() => fetchTasks());
  }

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", fontFamily: "Arial" }}>
      <h1>Agenda</h1>

      {/* Add new task */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && createTask()}
          placeholder="Add a new task..."
          style={{ flex: 1, padding: "8px", fontSize: "16px" }}
        />
        <button onClick={createTask} style={{ padding: "8px 16px", fontSize: "16px" }}>
          Add
        </button>
      </div>

      {/* Task list */}
      {tasks.map((task) => (
        <div
          key={task.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "12px",
            marginBottom: "8px",
            border: "1px solid #ddd",
            borderRadius: "4px",
          }}
        >
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task)}
          />
          <span style={{
            flex: 1,
            textDecoration: task.completed ? "line-through" : "none",
            color: task.completed ? "#999" : "#000"
          }}>
            {task.title}
          </span>
          <button onClick={() => deleteTask(task.id)} style={{ color: "red" }}>
            Delete
          </button>
        </div>
      ))}

      {tasks.length === 0 && <p style={{ color: "#999" }}>No tasks yet. Add one above!</p>}
    </div>
  );
}

export default App;