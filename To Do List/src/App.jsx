

import { useState } from "react";
import "./App.css";

function App() {
  // Stores the text currently typed in the input
  const [search, setSearch] = useState("");

  // Stores all the tasks added by the user
  const [work, setWork] = useState([]);

  // Function to add a new task
  function Handleadd() {
    // Prevent adding an empty task
    if (search.trim() === "") return;

    // Create a new array with previous tasks and the new task
    setWork([...work, search.trim()]);

    // Clear the input after adding the task
    setSearch("");
  }

  // Function to delete a specific task
  function HandleDelete(index) {
    // Keep every task except the one at the selected index
    const task = work.filter((_, i) => i !== index);

    // Update the tasks array
    setWork(task);
  }

  // Function to clear the input field
  function HandleClear() {
    setSearch("");
  }

  return (
    <div className="app">

      {/* Main To-Do List container */}
      <div className="todo-container">

        {/* Page title and subtitle */}
        <h1>
          My Tasks<span>.</span>
        </h1>

        <p className="subtitle">
          Keep your day organized.
        </p>

        {/* Input field and Add button */}
        <div className="input-section">

          <input
            type="text"
            value={search}

            // Update search whenever the user types
            onChange={(e) => setSearch(e.target.value)}

            // Add task when Enter is pressed
            onKeyDown={(e) => e.key === "Enter" && Handleadd()}

            placeholder="What needs to be done?"
          />

          <button className="add-btn" onClick={Handleadd}>
            Add +
          </button>

        </div>

        {/* Clear the input field */}
        <button className="clear-btn" onClick={HandleClear}>
          Clear input
        </button>

        {/* Task heading and task counter */}
        <div className="task-header">
          <h2>Your Tasks</h2>
          <span>{work.length} tasks</span>
        </div>

        {/* Display all tasks */}
        <ul className="task-list">

          {work.map((item, index) => (
            <li className="task-item" key={index}>

              {/* Display the current task */}
              <span>{item}</span>

              {/* Delete the selected task */}
              <button
                className="delete-btn"
                onClick={() => HandleDelete(index)}
              >
                Delete
              </button>

            </li>
          ))}

        </ul>

        {/* Show a message when there are no tasks */}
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
