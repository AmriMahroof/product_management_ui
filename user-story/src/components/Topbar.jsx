import React from "react";

export default function Topbar() {
  return (
    <div className="w-full bg-white border-b">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <div className="text-lg font-semibold">Product Management</div>
        <div className="text-sm text-gray-500">Configure your product with customizable special fields</div>
      </div>
    </div>
  );
}
