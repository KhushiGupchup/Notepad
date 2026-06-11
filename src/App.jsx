import { useState } from "react";

import NameForm from "./components/NameForm";
import Greeting from "./components/Greeting";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [name, setName] = useState("");
  const [isNameSubmitted, setIsNameSubmitted] = useState(false);
  const [tasks, setTasks] = useState([]);

  const handleNameSubmit = (enteredName) => {
    if (!enteredName.trim()) return;

    setName(enteredName);
    setIsNameSubmitted(true);
  };

  const addTask = (task, category) => {
    const newTask = {
      id: Date.now(),
      task,
      category,
    };

    setTasks((prev) => [...prev, newTask]);
  };

 return (
  <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-slate-200 p-6">
    <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200 p-8">

      <h1 className="text-4xl font-bold text-slate-800 mb-2">
        Personal Notepad
      </h1>

      <p className="text-slate-500 mb-6">
        Capture tasks and stay organized.
      </p>

      {/* NAME */}
      {!isNameSubmitted && (
        <NameForm onSubmitName={handleNameSubmit} />
      )}

      {/* AFTER NAME */}
      {isNameSubmitted && (
        <>
          <Greeting name={name} />

          {/* 👇 TASK LIST FIRST */}
          <TaskList tasks={tasks} />

          {/* 👇 TASK FORM BELOW */}
          <TaskForm addTask={addTask} />
        </>
      )}

    </div>
  </div>
);
}

export default App;