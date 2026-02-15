import { useState } from 'react';

function readLS(key, initialValue) {
  try {
    const item = localStorage.getItem(key);
    return item !== null ? JSON.parse(item) : initialValue;
  } catch {
    return initialValue;
  }
}

function writeLS(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`useLocalStorage write error [${key}]:`, e);
  }
}

export default function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => readLS(key, initialValue));

  const setValue = (value) => {
    const valueToStore = value instanceof Function ? value(storedValue) : value;
    setStoredValue(valueToStore);
    writeLS(key, valueToStore);
  };

  const removeValue = () => {
    try { localStorage.removeItem(key); } catch {}
    setStoredValue(initialValue);
  };

  return [storedValue, setValue, removeValue];
}
