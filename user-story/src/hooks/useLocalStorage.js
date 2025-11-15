import { useState, useEffect } from "react";

export default function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initialValue;
    } catch (err) {
      // Fallback if JSON parse or localStorage fails
      console.warn("useLocalStorage: Failed to load value", err);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (err) {
      // Prevent empty catch block ESLint error
      console.warn("useLocalStorage: Failed to save value", err);
    }
  }, [key, state]);

  return [state, setState];
}
