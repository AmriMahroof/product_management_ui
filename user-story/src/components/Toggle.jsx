import React from "react";

export default function Toggle({ checked, onChange, label }) {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => onChange(!checked)}
        className={`w-11 h-6 rounded-full p-1 flex items-center ${checked ? "bg-blue-600" : "bg-gray-200"}`}
        aria-pressed={checked}
      >
        <div className={`w-4 h-4 rounded-full bg-white transform ${checked ? "translate-x-5" : ""}`} />
      </button>
      {label && <div className="text-sm text-gray-700">{label}</div>}
    </div>
  );
}
