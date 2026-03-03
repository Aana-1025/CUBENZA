import { useEffect, useRef } from "react";

const TreePanel = ({ history }) => {
  const bottomRef = useRef(null);

  // 🔥 Auto scroll to bottom whenever history changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  return (
    <div className="w-72 h-full p-6 bg-white rounded-r-3xl shadow-xl overflow-y-auto">
      <h2 className="text-xl font-semibold text-purple-600 mb-6">
        Move History
      </h2>

      <div className="space-y-3">
        {history.map((move, index) => (
          <div
            key={index}
            className="px-4 py-2 rounded-xl bg-purple-100 shadow-sm"
          >
            {index + 1}. {move}
          </div>
        ))}

        {/* 👇 Invisible div for auto scroll */}
        <div ref={bottomRef}></div>
      </div>
    </div>
  );
};

export default TreePanel;