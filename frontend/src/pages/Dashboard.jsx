

import React, { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  CheckCircle,
  Clock,
  ListTodo,
  Pencil,
  LogOut,
  Search,
  X,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tasks from MongoDB
  const fetchTasks = async () => {
    try {
      setError("");
      const response = await API.get("/tasks");
      setTasks(response.data);
    } catch (err) {
      setError("Unable to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add or update task
  const addTask = async () => {
    if (!newTask.trim()) {
      setError("Please enter a task title.");
      return;
    }

    try {
      setError("");

      const taskData = {
        title: newTask.trim(),
        description: description.trim(),
      };

      if (editingId) {
        await API.put(`/tasks/${editingId}`, taskData);
      } else {
        await API.post("/tasks", taskData);
      }

      setNewTask("");
      setDescription("");
      setEditingId(null);

      await fetchTasks();
    } catch (err) {
      setError("Unable to save task.");
    }
  };

  // Edit task
  const editTask = (task) => {
    setNewTask(task.title);
    setDescription(task.description || "");
    setEditingId(task._id);
  };

  // Update status
  const updateStatus = async (id, status) => {
    try {
      setError("");
      await API.put(`/tasks/${id}`, { status });
      await fetchTasks();
    } catch (err) {
      setError("Unable to update task.");
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      setError("");
      await API.delete(`/tasks/${id}`);
      await fetchTasks();
    } catch (err) {
      setError("Unable to delete task.");
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setNewTask("");
    setDescription("");
    setEditingId(null);
    setError("");
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Search tasks
  const filteredTasks = tasks.filter((task) =>
    `${task.title} ${task.description || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      <header className="header">
        <div>
          <h1>Task Manager</h1>
          <p>Organize your work and achieve your goals.</p>
        </div>

        <button onClick={logout}>
          <LogOut size={18} /> Logout
        </button>
      </header>

      <section className="stats">
        <div className="stat-card">
          <ListTodo size={28} />
          <h2>{tasks.length}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stat-card">
          <Clock size={28} />
          <h2>
            {tasks.filter(t => t.status === "Pending").length}
          </h2>
          <p>Pending</p>
        </div>

        <div className="stat-card">
          <CheckCircle size={28} />
          <h2>
            {tasks.filter(t => t.status === "Completed").length}
          </h2>
          <p>Completed</p>
        </div>
      </section>

      <section className="task-section">
        <h2>My Tasks</h2>

        {error && <p className="error-message">{error}</p>}

        {/* Task Title */}
        <div className="add-task">
          <input
            type="text"
            placeholder="Enter task title..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
        </div>

        {/* Task Description */}
        <div className="description-box">
          <textarea
            placeholder="Enter task description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />
        </div>

        {/* Add or Update Button */}
        <div className="add-task">
          <button onClick={addTask} disabled={loading}>
            <Plus size={18} />
            {editingId ? "Update Task" : "Add Task"}
          </button>

          {editingId && (
            <button onClick={cancelEdit}>
              <X size={18} /> Cancel
            </button>
          )}
        </div>

        {/* Search */}
        <div className="search-box">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search tasks by title or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Task List */}
        <div className="task-list">
          {loading ? (
            <p>Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <p className="empty">
              {search
                ? "No matching tasks found."
                : "No tasks yet. Add your first task!"}
            </p>
          ) : (
            filteredTasks.map((task) => (
              <div className="task-card" key={task._id}>
                <div className="task-info">
                  <h3>{task.title}</h3>

                  {task.description && (
                    <p className="task-description">
                      {task.description}
                    </p>
                  )}

                  <span
                    className={task.status.toLowerCase().replace(" ", "-")}
                  >
                    {task.status}
                  </span>
                </div>

                <div className="task-actions">
                  <select
                    value={task.status}
                    onChange={(e) =>
                      updateStatus(task._id, e.target.value)
                    }
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>

                  <button onClick={() => editTask(task)}>
                    <Pencil size={18} />
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(task._id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
