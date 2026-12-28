
import { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [work, setWork] = useState([]);

  function Handleadd() {
    if (search.trim() === "") return;

    setWork([...work, search.trim()]);
    setSearch("");
  }

  function HandleDelete(index) {
    const task = work.filter((_, i) => i !== index);
    setWork(task);
  }

  function HandleClear() {
    setSearch("");
  }

  return (
    <div className="app">
      <div className="todo-container">

        <h1>My Tasks<span>.</span></h1>
        <p className="subtitle">Keep your day organized.</p>

        <div className="input-section">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && Handleadd()}
            placeholder="What needs to be done?"
          />

          <button className="add-btn" onClick={Handleadd}>
            Add +
          </button>
        </div>

        <button className="clear-btn" onClick={HandleClear}>
          Clear input
        </button>

        <div className="task-header">
          <h2>Your Tasks</h2>
          <span>{work.length} tasks</span>
        </div>

        <ul className="task-list">
          {work.map((item, index) => (
            <li className="task-item" key={index}>
              <span>{item}</span>

              <button
                className="delete-btn"
                onClick={() => HandleDelete(index)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {work.length === 0 && (
          <p className="empty-message">
            No tasks yet. Add your first task!
          </p>
        )}

      </div>
    </div>
  );
}

export default App;
