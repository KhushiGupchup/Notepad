function Greeting({ name }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-slate-800">
        Hello, {name} 👋
      </h2>

      <p className="mt-2 text-slate-500">
        What's on your mind today?
      </p>
    </div>
  );
}

export default Greeting;