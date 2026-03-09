import { useMemo, useState } from "react";
import "./App.css";

function App() {
  const [currentTab, setCurrentTab] = useState("all");
  const [inputValue, setInputValue] = useState("");

  const [tasks, setTasks] = useState([
    { id: 1, text: "Do coding challenges", active: true },
    { id: 2, text: "Do coding challenges", active: true },
    { id: 3, text: "Do coding challenges", active: false },
  ]);

  const filteredTasks = useMemo(() => {
    if (currentTab === "active") {
      return tasks.filter((task) => task.active === true);
    }

    if (currentTab === "completed") {
      return tasks.filter((task) => task.active === false);
    }

    return tasks;
  }, [currentTab, tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();

    if (currentTab === "completed") return;

    const newText = inputValue.trim();
    if (!newText) return;

    const newTask = {
      id: Date.now(),
      text: newText,
      active: true,
    };

    setTasks((prev) => [...prev, newTask]);
    setInputValue("");
  };

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, active: !task.active }
          : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    if (currentTab !== "completed") return;

    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleDeleteAllCompleted = () => {
    setTasks((prev) => prev.filter((task) => task.active === true));
  };

  return (
    <div className="app">
      <div className="todo-container">

        <h1 className="todo-title">#todo</h1>

        <div className="tabs">
          <button
            className={currentTab === "all" ? "tab active-tab" : "tab"}
            onClick={() => setCurrentTab("all")}
          >
            All
          </button>

          <button
            className={currentTab === "active" ? "tab active-tab" : "tab"}
            onClick={() => setCurrentTab("active")}
          >
            Active
          </button>

          <button
            className={currentTab === "completed" ? "tab active-tab" : "tab"}
            onClick={() => setCurrentTab("completed")}
          >
            Completed
          </button>
        </div>

        {currentTab !== "completed" && (
          <form className="add-form" onSubmit={handleAddTask}>
            <input
              type="text"
              placeholder="add details"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />

            <button type="submit">Add</button>
          </form>
        )}

        <div className="task-list">

          {currentTab === "completed" && filteredTasks.length === 0 && (
            <p className="empty-message">
              Congratulations! You've completed all your tasks.
              <br />
              Time to relax or start something new.
            </p>
          )}

          {filteredTasks.map((task) => (
            <div className="task-item" key={task.id}>
              <label className="task-left">
                <input
                  type="checkbox"
                  checked={!task.active}
                  onChange={() => handleToggleTask(task.id)}
                />

                <span className={!task.active ? "completed-text" : ""}>
                  {task.text}
                </span>
              </label>

              {currentTab === "completed" && (
                <button
                  className="delete-one-btn"
                  onClick={() => handleDeleteTask(task.id)}
                >
                  🗑
                </button>
              )}
            </div>
          ))}
        </div>

        {currentTab === "completed" && filteredTasks.length > 0 && (
          <div className="delete-all-wrap">
            <button
              className="delete-all-btn"
              onClick={handleDeleteAllCompleted}
            >
              delete all
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;