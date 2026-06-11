import { useState } from "react";

function NameForm({ onSubmitName }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitName(input);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-50 border border-slate-200 rounded-2xl p-6"
    >
      <label className="block text-sm font-semibold text-slate-700 mb-2">
        What's your name?
      </label>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter your name"
        className="
          w-full
          rounded-xl
          border
          border-slate-300
          px-4
          py-3
          mb-4
          outline-none
          focus:border-indigo-500
          focus:ring-4
          focus:ring-indigo-100
        "
      />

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
        Continue
      </button>
    </form>
  );
}

export default NameForm;