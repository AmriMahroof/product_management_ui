import React from "react";

const tabs = [
  { id: "basic", label: "Basic Info" },
  { id: "special", label: "Special Fields" },
  { id: "preview", label: "Customer Preview" },
  { id: "review", label: "Review & Save" },
];

export default function Sidebar({ active, setActive }) {
  return (
    <aside className="left-column w-60 p-4">
      <div className="panel sticky top-4">
        <h2 className="text-sm font-semibold mb-4">Product Management</h2>
        <div className="space-y-2">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`nav-tab ${active === t.id ? "active" : ""}`}
            >
              {t.label}
            </button>
          ))}
        </div>

      </div>
    </aside>
  );
}
