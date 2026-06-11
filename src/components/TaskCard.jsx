function TaskCard({ task }) {
  const colors = {
    Work: "bg-blue-100 text-blue-700",
    Study: "bg-green-100 text-green-700",
    Personal: "bg-purple-100 text-purple-700",
    Health: "bg-red-100 text-red-700",
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-start">
        <h3 className="font-semibold text-slate-800">
          {task.task}
        </h3>

        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            colors[task.category]
          }`}
        >
          {task.category}
        </span>
      </div>
    </div>
  );
}

export default TaskCard;