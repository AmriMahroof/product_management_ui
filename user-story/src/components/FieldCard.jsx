import React from "react";

export default function FieldCard({ idx, field, onChange, onRemove }) {
  return (
    <div className="panel mb-4">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm font-medium">Special Field #{idx + 1}</div>
        <button className="text-sm text-red-500" onClick={() => onRemove(idx)}>Remove</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="md:col-span-2">
          <label className="text-sm font-medium">Label *</label>
          <input className="input mt-2" value={field.label} onChange={e => onChange(idx, { ...field, label: e.target.value })} placeholder="e.g., Engraving Text" />
        </div>

        <div>
          <label className="text-sm font-medium">Type *</label>
          <select className="input mt-2" value={field.type} onChange={e => onChange(idx, { ...field, type: e.target.value })}>
            <option value="text">Text</option>
            <option value="dropdown">Dropdown</option>
          </select>
        </div>

        <div className="md:col-span-3 mt-2">
          <label className="text-sm font-medium">Pricing Model</label>
          <div className="mt-2 flex gap-2">
            <button className={`px-3 py-1 border rounded ${field.pricing === "base" ? "bg-blue-50 border-blue-200" : "bg-white"}`} onClick={() => onChange(idx, { ...field, pricing: "base" })}>Base Price</button>
            <button className={`px-3 py-1 border rounded ${field.pricing === "perChar" ? "bg-blue-50 border-blue-200" : "bg-white"}`} onClick={() => onChange(idx, { ...field, pricing: "perChar" })}>Per Character</button>
            <button className={`px-3 py-1 border rounded ${field.pricing === "perOption" ? "bg-blue-50 border-blue-200" : "bg-white"}`} onClick={() => onChange(idx, { ...field, pricing: "perOption" })}>Per Option</button>
          </div>
        </div>

        {field.type === "dropdown" && (
          <div className="md:col-span-3">
            <label className="text-sm mt-2">Options</label>
            <div className="space-y-2 mt-2">
              {field.options.map((opt, i) => (
                <div key={i} className="flex gap-2">
                  <input className="input flex-1" value={opt.label} onChange={e => {
                    const newOptions = field.options.map((o, idxOpt) => idxOpt === i ? { ...o, label: e.target.value } : o);
                    onChange(idx, { ...field, options: newOptions });
                  }} placeholder="Option label" />
                  <input className="input w-32" value={opt.price} onChange={e => {
                    const newOptions = field.options.map((o, idxOpt) => idxOpt === i ? { ...o, price: e.target.value } : o);
                    onChange(idx, { ...field, options: newOptions });
                  }} placeholder="$0.00" />
                </div>
              ))}

              <div>
                <button className="btn-ghost mt-2" onClick={() => onChange(idx, { ...field, options: [...field.options, { label: "", price: "" }] })}>+ Add Option</button>
              </div>
            </div>
          </div>
        )}

        {field.type === "text" && (
          <div className="md:col-span-3">
            <label className="text-sm mt-2">Example / Placeholder</label>
            <input className="input mt-2" value={field.placeholder} onChange={e => onChange(idx, { ...field, placeholder: e.target.value })} placeholder="Customer pays $0 per character" />
          </div>
        )}
      </div>
    </div>
  );
}
