import React, { useMemo } from "react";

export default function CustomerPreview({ data, fields, enabled }) {
  const runningTotal = useMemo(() => {
    let total = Number(data.basePrice || 0);
    if (!enabled) return total;
    for (const f of fields) {
      if (f.pricing === "perChar") {
        // use placeholder length as example
        const length = (f.exampleText || "").length || 0;
        total += Number(f.price || 0) * length;
      } else if (f.pricing === "perOption") {
        // find selected option price from preview selection if supplied
        const sel = f.selectedOption || null;
        const opt = f.options?.find(o => o.label === sel);
        total += Number(opt?.price || 0);
      } else if (f.pricing === "base") {
        total += Number(f.price || 0);
      }
    }
    return total;
  }, [data.basePrice, fields, enabled]);

  return (
    <div className="panel">
      <div className="section-header">Customer Preview</div>

      <div className="bg-gray-50 border border-gray-100 rounded-md p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-start">
          <div className="md:col-span-2">
            <label className="text-sm text-gray-600">Product Name</label>
            <div className="mt-1">
              <input className="input" value={data.name || "Example Product"} readOnly />
            </div>

            {enabled && fields.map((f, idx) => (
              <div key={idx} className="mt-3">
                <label className="text-sm text-gray-600">{f.label || `Field ${idx+1}`}</label>
                <div className="mt-1">
                  {f.type === "text" ? (
                    <input className="input" placeholder={f.placeholder || "Type here..."} />
                  ) : (
                    <select className="input">
                      <option> Select an option </option>
                      {f.options?.map((o,i) => <option key={i}>{o.label}</option>)}
                    </select>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div>
            <label className="text-sm text-gray-600">Running Total</label>
            <div className="mt-1">
              <input className="input" value={`$${runningTotal.toFixed(2)}`} readOnly />
            </div>

            <div className="mt-3 text-sm">
              <div className="text-gray-500">Total Price</div>
              <div className="mt-1 font-semibold text-lg">$ {runningTotal.toFixed(2)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
