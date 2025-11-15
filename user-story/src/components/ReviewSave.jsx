import React from "react";

export default function ReviewSave({ fields, onSave, onCancel, validations }) {
  return (
    <div className="panel mt-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <div className="text-sm font-medium mb-2">Special Fields Summary</div>
          <div className="space-y-2">
            {fields.length === 0 && (
              <div className="text-sm text-gray-500">No special fields added</div>
            )}

            {fields.map((f, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-gray-50 border border-gray-100 rounded p-3"
              >
                <div>
                  {i + 1}. {f.label || "Untitled"} ({f.type})
                </div>

                <div className="text-sm text-gray-500">
                  {f.pricing === "perChar"
                    ? "Per char"
                    : f.pricing === "perOption"
                    ? "Per option"
                    : "Base"}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-sm font-medium mb-2">Validation</div>
          <div className="bg-gray-50 p-3 rounded">
            <div className="text-xs text-gray-500 mb-3">
              All required fields must be filled before saving.
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm">Max fields</div>
              <div className="text-sm font-medium">{fields.length}/4</div>
            </div>

            <div className="mt-3">
              <button
                className="btn-primary w-full"
                onClick={onSave}
                disabled={!validations}
              >
                Save Product
              </button>
            </div>

            <div className="mt-2">
              <button className="btn-ghost w-full" onClick={onCancel}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
