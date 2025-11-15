import React from "react";

export default function BasicInfo({ data, setData, errors, validateField }) {
  return (
    <div className="panel mb-5">
      <div className="section-header">Basic Product Information</div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Product Name *</label>
          <input
            className="input mt-2"
            value={data.name}
            onChange={e => { setData(d => ({ ...d, name: e.target.value })); validateField("name", e.target.value, { required: true, minLength: 2 }); }}
            placeholder="Enter product name"
          />
          {errors.name && <div className="text-xs text-red-500 mt-1">{errors.name}</div>}
        </div>

        <div>
          <label className="block text-sm font-medium">Base Price ($)</label>
          <input
            className="input mt-2"
            type="number"
            value={data.basePrice}
            onChange={e => setData(d => ({ ...d, basePrice: e.target.value }))}
            placeholder="0.00"
            min="0"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium">Product Description</label>
          <textarea
            className="input mt-2 h-28"
            value={data.description}
            onChange={e => setData(d => ({ ...d, description: e.target.value }))}
            placeholder="Describe your product"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">SKU</label>
          <input className="input mt-2" value={data.sku} onChange={e => setData(d => ({ ...d, sku: e.target.value }))} placeholder="Optional" />
          <div className="helper">Optional</div>
        </div>
      </div>
    </div>
  );
}
