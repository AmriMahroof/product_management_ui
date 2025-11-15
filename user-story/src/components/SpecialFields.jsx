import React from "react";
import FieldCard from "./FieldCard";
import Toggle from "./Toggle";

export default function SpecialFields({ enabled, setEnabled, fields, setFields }) {
  const addField = () => {
    if (fields.length >= 4) return;
    setFields(f => [...f, { label: "", type: "text", pricing: "base", options: [], placeholder: "" }]);
  };

  const updateField = (idx, next) => {
    setFields(f => f.map((x, i) => i === idx ? next : x));
  };

  const removeField = (idx) => {
    setFields(f => f.filter((_, i) => i !== idx));
  };

  return (
    <div>
      <div className="panel mb-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Toggle checked={enabled} onChange={setEnabled} label="Enable Special Fields" />
          <div className="text-sm text-gray-500">Add up to 4 customizable fields</div>
        </div>
        <div className="text-sm text-gray-400">{fields.length}/4 enabled</div>
      </div>

      {enabled && (
        <div>
          {fields.map((f, idx) => (
            <FieldCard key={idx} idx={idx} field={f} onChange={updateField} onRemove={removeField} />
          ))}

          <div className="mt-3">
            <button className="btn-primary" onClick={addField} disabled={fields.length >= 4}>+ Add Special Field ({fields.length}/4)</button>
          </div>
        </div>
      )}
    </div>
  );
}
