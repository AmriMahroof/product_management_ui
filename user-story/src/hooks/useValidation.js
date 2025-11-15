import { useState } from "react";

export function useValidation() {
  const [errors, setErrors] = useState({});

  const validateField = (name, value, rules = {}) => {
    let err = "";
    if (rules.required && (value === "" || value === null || value === undefined)) {
      err = "This field is required";
    } else if (rules.minLength && String(value).length < rules.minLength) {
      err = `Minimum ${rules.minLength} characters`;
    } else if (rules.maxLength && String(value).length > rules.maxLength) {
      err = `Maximum ${rules.maxLength} characters`;
    } else if (rules.min != null && Number(value) < rules.min) {
      err = `Minimum ${rules.min}`;
    }
    setErrors(prev => ({ ...prev, [name]: err }));
    return !err;
  };

  const validateAll = (checks) => {
    // checks: { name: { value, rules } }
    let ok = true;
    Object.entries(checks).forEach(([n, { value, rules }]) => {
      const res = validateField(n, value, rules);
      if (!res) ok = false;
    });
    return ok;
  };

  return { errors, validateField, validateAll, setErrors };
}
