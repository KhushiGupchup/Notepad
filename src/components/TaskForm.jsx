import { useState } from "react";

function TaskForm({ addTask }) {
  const [task, setTask] = useState("");
  const [category, setCategory] = useState("Work");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.trim()) return;

    addTask(task, category);

    setTask("");
    setCategory("Work");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mt-5"
    >
      <h3 className="text-lg font-semibold text-slate-800 mb-5">
        Add New Task
      </h3>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Task Name
          </label>

          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Learn React Components"
            className="
              w-full
              rounded-xl
              border
              border-slate-300
              px-4
              py-3
              outline-none
              transition
              focus:border-indigo-500
              focus:ring-4
              focus:ring-indigo-100
            "
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Category
          </label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="
              w-full
              rounded-xl
              border
              border-slate-300
              px-4
              py-3
              outline-none
              transition
              focus:border-indigo-500
              focus:ring-4
              focus:ring-indigo-100
            "
          >
            <option>Work</option>
            <option>Study</option>
            <option>Personal</option>
            <option>Health</option>
          </select>
        </div>

        <button
          type="submit"
          className="
            w-full
            bg-indigo-600
            hover:bg-indigo-700
            text-white
            font-semibold
            py-3
            rounded-xl
            transition
          "
        >
          Add Task
        </button>
      </div>
    </form>
  );
}

export default TaskForm;