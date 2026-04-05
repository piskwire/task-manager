import { useState } from "react";

const FILTERS = ["All", "Active", "Completed"];

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Build my portfolio", done: true },
    { id: 2, text: "Learn React hooks", done: false },
    { id: 3, text: "Push projects to GitHub", done: false },
  ]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("All");

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input.trim(), done: false }]);
    setInput("");
  };

  const toggleTask = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const clearCompleted = () => setTasks(tasks.filter((t) => !t.done));

  const filtered = tasks.filter((t) => {
    if (filter === "Active") return !t.done;
    if (filter === "Completed") return t.done;
    return true;
  });

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>Task Manager</h1>
          <span style={styles.counter}>{remaining} remaining</span>
        </div>

        {/* Input */}
        <div style={styles.inputRow}>
          <input
            style={styles.input}
            type="text"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button style={styles.addBtn} onClick={addTask}>
            + Add
          </button>
        </div>

        {/* Filters */}
        <div style={styles.filters}>
          {FILTERS.map((f) => (
            <button
              key={f}
              style={{
                ...styles.filterBtn,
                ...(filter === f ? styles.filterActive : {}),
              }}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Task List */}
        <ul style={styles.list}>
          {filtered.length === 0 && (
            <li style={styles.empty}>No tasks here 🎉</li>
          )}
          {filtered.map((task) => (
            <li key={task.id} style={styles.taskItem}>
              <button
                style={{
                  ...styles.checkbox,
                  ...(task.done ? styles.checkboxDone : {}),
                }}
                onClick={() => toggleTask(task.id)}
              >
                {task.done ? "✓" : ""}
              </button>
              <span
                style={{
                  ...styles.taskText,
                  ...(task.done ? styles.taskDone : {}),
                }}
              >
                {task.text}
              </span>
              <button
                style={styles.deleteBtn}
                onClick={() => deleteTask(task.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        {/* Footer */}
        {tasks.some((t) => t.done) && (
          <button style={styles.clearBtn} onClick={clearCompleted}>
            Clear completed
          </button>
        )}
      </div>

      <p style={styles.credit}>
        Built by <span style={{ color: "#a78bfa" }}>Youssef El Fakkany</span>
      </p>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0a0a0f",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem 1rem",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  card: {
    background: "#111118",
    border: "1px solid rgba(108,99,255,0.2)",
    borderRadius: "20px",
    padding: "2rem",
    width: "100%",
    maxWidth: "520px",
    boxShadow: "0 0 40px rgba(108,99,255,0.1)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1.5rem",
  },
  title: {
    fontSize: "1.6rem",
    fontWeight: "700",
    color: "#f0f0f5",
    margin: 0,
  },
  counter: {
    background: "rgba(108,99,255,0.15)",
    color: "#a78bfa",
    fontSize: "0.8rem",
    fontWeight: "600",
    padding: "4px 12px",
    borderRadius: "20px",
    border: "1px solid rgba(108,99,255,0.2)",
  },
  inputRow: {
    display: "flex",
    gap: "0.75rem",
    marginBottom: "1rem",
  },
  input: {
    flex: 1,
    background: "#1a1a24",
    border: "1px solid rgba(108,99,255,0.2)",
    borderRadius: "10px",
    padding: "0.75rem 1rem",
    color: "#f0f0f5",
    fontSize: "0.95rem",
    outline: "none",
  },
  addBtn: {
    background: "#6c63ff",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "0.75rem 1.25rem",
    fontWeight: "600",
    fontSize: "0.9rem",
    cursor: "pointer",
  },
  filters: {
    display: "flex",
    gap: "0.5rem",
    marginBottom: "1.25rem",
  },
  filterBtn: {
    background: "transparent",
    border: "1px solid rgba(108,99,255,0.2)",
    borderRadius: "8px",
    padding: "5px 14px",
    color: "#8888aa",
    fontSize: "0.83rem",
    fontWeight: "500",
    cursor: "pointer",
  },
  filterActive: {
    background: "rgba(108,99,255,0.15)",
    color: "#a78bfa",
    borderColor: "rgba(108,99,255,0.4)",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "0.6rem",
  },
  empty: {
    textAlign: "center",
    color: "#8888aa",
    padding: "2rem",
    fontSize: "0.95rem",
  },
  taskItem: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    background: "#1a1a24",
    border: "1px solid rgba(108,99,255,0.1)",
    borderRadius: "10px",
    padding: "0.75rem 1rem",
    transition: "border-color 0.2s",
  },
  checkbox: {
    width: "22px",
    height: "22px",
    borderRadius: "6px",
    border: "2px solid rgba(108,99,255,0.4)",
    background: "transparent",
    color: "#a78bfa",
    fontSize: "0.75rem",
    fontWeight: "700",
    cursor: "pointer",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxDone: {
    background: "#6c63ff",
    border: "2px solid #6c63ff",
    color: "#fff",
  },
  taskText: {
    flex: 1,
    color: "#f0f0f5",
    fontSize: "0.95rem",
  },
  taskDone: {
    textDecoration: "line-through",
    color: "#8888aa",
  },
  deleteBtn: {
    background: "transparent",
    border: "none",
    color: "#8888aa",
    fontSize: "0.85rem",
    cursor: "pointer",
    padding: "4px 6px",
    borderRadius: "6px",
  },
  clearBtn: {
    marginTop: "1rem",
    background: "transparent",
    border: "1px solid rgba(255,100,100,0.3)",
    borderRadius: "8px",
    padding: "6px 16px",
    color: "#ff6b6b",
    fontSize: "0.83rem",
    cursor: "pointer",
    width: "100%",
  },
  credit: {
    marginTop: "1.5rem",
    color: "#8888aa",
    fontSize: "0.8rem",
  },
};