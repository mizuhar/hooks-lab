import { useState, useEffect } from 'react';

export default function useLocalStorage(key, initialValue) {
  // 1. Четем от localStorage само при първия рендер (lazy initializer)
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch (error) {
      console.error('Грешка при четене от localStorage:', error);
      return initialValue;
    }
  });

  // 2. При всяка промяна на key или value записваме в localStorage
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Грешка при запис в localStorage:', error);
    }
  }, [key, value]);

  // 3. Връщаме двойката, съвместима с useState
  return [value, setValue];
}