import { useRef, useState } from "react";
import CubeCanvas from "./components/cube/CubeCanvas";
import ControlPanel from "./components/controls/ControlPanel";
import TreePanel from "./components/tree/TreePanel";
import { SOLVED_STATE, applyMove } from "./utils/cubeState";
import API from "./services/api";

function App() {
  const cubeRef = useRef();

  const [cubeState, setCubeState] = useState(SOLVED_STATE);
  const [history, setHistory] = useState([]);

  // ===============================
  // Visual Move Execution
  // ===============================
  const executeMove = (move) => {
    if (!cubeRef.current) return;

    if (move === "R") cubeRef.current.rotateRightFace();
    if (move === "R'") cubeRef.current.rotateRightPrimeFace();
    if (move === "U") cubeRef.current.rotateUpFace();
    if (move === "U'") cubeRef.current.rotateUpPrimeFace();
  };

  // ===============================
  // Handle Move (Manual Click)
  // ===============================
  const handleMove = (move) => {
    const newState = applyMove(cubeState, move);
    setCubeState(newState);

    executeMove(move);

    setHistory((prev) => [...prev, move]);

    console.log("Current Cube State:", newState);
  };

  // ===============================
  // Undo
  // ===============================
  const handleUndo = () => {
    if (history.length === 0) return;

    const lastMove = history[history.length - 1];

    const inverse =
      lastMove === "R"
        ? "R'"
        : lastMove === "R'"
        ? "R"
        : lastMove === "U"
        ? "U'"
        : "U";

    const newState = applyMove(cubeState, inverse);
    setCubeState(newState);

    executeMove(inverse);

    setHistory((prev) => prev.slice(0, -1));
  };

  // ===============================
  // Clear
  // ===============================
  const handleClear = () => {
    setCubeState(SOLVED_STATE);
    setHistory([]);
    console.log("Cube Reset to Solved State");
  };

  // ===============================
  // Backend Test
  // ===============================
  const handleTestBackend = async () => {
    try {
      const response = await API.get("/test");
      alert(response.data);
    } catch (error) {
      console.error(error);
      alert("Backend connection failed");
    }
  };

  // ===============================
  // Solve (Calls Backend)
  // ===============================
  const handleSolve = async () => {
  try {
    const response = await API.post("/solve", {
      cubeState: cubeState,
    });

    const solutionMoves = response.data.solution;

    if (!solutionMoves || solutionMoves.length === 0) {
      alert("No solution returned");
      return;
    }

    for (let move of solutionMoves) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      executeMove(move); // 🔥 only visual rotation
    }

    // 🔥 After animation, reset logical state to solved
    setCubeState(SOLVED_STATE);
    setHistory([]);

  } catch (error) {
    console.error(error);
    alert("Solve failed");
  }
};

  return (
    <div className="h-screen flex flex-col">

      <div className="flex flex-1 overflow-hidden">

        <TreePanel history={history} />

        <div className="flex-1 flex items-center justify-center">
          <CubeCanvas ref={cubeRef} />
        </div>

      </div>

      <ControlPanel
        onMove={handleMove}
        onUndo={handleUndo}
        onClear={handleClear}
        onTestBackend={handleTestBackend}
        onSolve={handleSolve}
      />

    </div>
  );
}

export default App;