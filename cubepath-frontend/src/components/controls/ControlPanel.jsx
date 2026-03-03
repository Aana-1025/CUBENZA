const ControlPanel = ({
  onMove,
  onUndo,
  onClear,
  onTestBackend,
  onSolve,
}) => {
  return (
    <div className="h-24 flex items-center justify-center gap-4 bg-white shadow-inner">

      {["R", "R'", "U", "U'"].map((move) => (
        <button
          key={move}
          onClick={() => onMove(move)}
          className="px-6 py-2 rounded-xl bg-purple-200 hover:bg-purple-300 transition shadow"
        >
          {move}
        </button>
      ))}

      <button
        onClick={onUndo}
        className="px-6 py-2 rounded-xl bg-yellow-200 hover:bg-yellow-300 transition shadow"
      >
        Undo
      </button>

      <button
        onClick={onClear}
        className="px-6 py-2 rounded-xl bg-pink-200 hover:bg-pink-300 transition shadow"
      >
        Clear
      </button>

      <button
        onClick={onSolve}
        className="px-6 py-2 rounded-xl bg-green-200 hover:bg-green-300 transition shadow"
      >
        Solve
      </button>

      <button
        onClick={onTestBackend}
        className="px-6 py-2 rounded-xl bg-blue-200 hover:bg-blue-300 transition shadow"
      >
        Test Backend
      </button>

    </div>
  );
};

export default ControlPanel;