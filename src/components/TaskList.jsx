import TaskCard from "./TaskCard";

function TaskList({ tasks }) {
  return (
    <div className="mt-8">
      
      <h2 className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mt-5 text-xl font-bold text-slate-800 mb-4">
        Your Tasks
      </h2>

      {tasks.length === 0 ? (
        <p className="text-slate-500">No tasks yet</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskList;