"use client";

import { useState, useEffect } from "react";
import { fetchTasks, type Task } from "../../services/todoService";

export default function TodoPage() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadTasks() {
      try {
        const data = await fetchTasks();

        if (active && data.length > 0) {
          setTasks((previousTasks) => [...data, ...previousTasks]);
        }
      } catch {
        if (active) {
          setError("Failed to load tasks");
        }
      }
    }

    loadTasks();

    return () => {
      active = false;
    };
  }, []);

  function addTask() {
    if (!task.trim()) return;

    setTasks((previousTasks) => [
      ...previousTasks,
      {
        id: Date.now(),
        text: task.trim(),
        completed: false,
      },
    ]);

    setTask("");
  }

  function toggleTask(id: number) {
    setTasks((previousTasks) =>
      previousTasks.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  }

  function deleteTask(id: number) {
    setTasks((previousTasks) => previousTasks.filter((item) => item.id !== id));
  }

  return (
    <main className="min-h-screen bg-slate-100 flex items-start justify-center px-4 py-16">
      <div className="w-full max-w-xl rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-center text-3xl font-bold text-slate-800">
          Todo List
        </h1>

        <p className="mb-8 text-center text-slate-500">
          Organize your tasks and stay productive.
        </p>

        {error && (
          <p
            role="alert"
            className="mb-4 rounded-lg bg-red-100 p-3 text-red-700"
          >
            {error}
          </p>
        )}

        <label htmlFor="task" className="mb-2 block font-medium text-slate-700">
          Task
        </label>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <input
            id="task"
            type="text"
            value={task}
            onChange={(event) => setTask(event.target.value)}
            placeholder="Enter a new task..."
            className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <button
            onClick={addTask}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Add Task
          </button>
        </div>

        <ul className="space-y-3">
          {tasks.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4"
            >
              <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleTask(item.id)}
                  className="h-5 w-5 shrink-0 cursor-pointer accent-blue-600"
                />

                <span
                  className={`break-words ${
                    item.completed ? "text-slate-400" : "text-slate-800"
                  }`}
                  style={{
                    textDecoration: item.completed ? "line-through" : "none",
                  }}
                >
                  {item.text}
                </span>
              </label>

              <button
                onClick={() => deleteTask(item.id)}
                className="shrink-0 rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
