import React, { useState } from "react";
import Topbar from "./components/Topbar";
import Sidebar from "./components/Sidebar";
import BasicInfo from "./components/BasicInfo";
import SpecialFields from "./components/SpecialFields";
import CustomerPreview from "./components/CustomerPreview";
import ReviewSave from "./components/ReviewSave";
import useLocalStorage from "./hooks/useLocalStorage";
import { useValidation } from "./hooks/useValidation";

export default function App() {
  // chosen tab
  const [active, setActive] = useState("basic");

  // product main state persisted
  const [product, setProduct] = useLocalStorage("pm:product", {
    name: "",
    description: "",
    basePrice: "0",
    sku: "",
  });

  // special fields
  const [specialEnabled, setSpecialEnabled] = useLocalStorage("pm:enabled", true);
  const [fields, setFields] = useLocalStorage("pm:fields", [
    { label: "Engraving (Text)", type: "text", pricing: "perChar", price: "0", placeholder: "Customer pays $0 per character", options: [] },
    { label: "Color (Dropdown)", type: "dropdown", pricing: "base", price: "0", options: [{ label: "Red", price: "0" }, { label: "Blue", price: "0" }] },
  ]);

  // validations (Removed setErrors to fix ESLint error)
  const { errors, validateField, validateAll } = useValidation();

  // Save handler
  const handleSave = () => {
    const ok = validateAll({
      name: { value: product.name, rules: { required: true, minLength: 2 } },
      basePrice: { value: product.basePrice, rules: { required: true } },
    });

    if (!ok) {
      setActive("basic");
      return alert("Fix validation errors before saving.");
    }

    const payload = {
      ...product,
      fields: specialEnabled ? fields : [],
    };

    alert("Product saved (demo). Check localStorage key 'pm:product' and 'pm:fields'.");
    console.log("Saved product", payload);
  };

  // Cancel handler
  const handleCancel = () => {
    if (confirm("Discard changes?")) {
      alert("Changes cancelled (demo).");
    }
  };

  return (
    <div className="min-h-screen">
      <Topbar />
      <div className="max-w-6xl mx-auto px-5 py-6 flex gap-6">
        <Sidebar active={active} setActive={setActive} />

        <main className="flex-1">
          {active === "basic" && (
            <BasicInfo data={product} setData={setProduct} errors={errors} validateField={validateField} />
          )}

          {active === "special" && (
            <SpecialFields enabled={specialEnabled} setEnabled={setSpecialEnabled} fields={fields} setFields={setFields} />
          )}

          {active === "preview" && (
            <CustomerPreview data={product} fields={fields} enabled={specialEnabled} />
          )}

          {active === "review" && (
            <ReviewSave fields={fields} enabled={specialEnabled} onSave={handleSave} onCancel={handleCancel} validations={true} />
          )}
        </main>
      </div>
    </div>
  );
}
