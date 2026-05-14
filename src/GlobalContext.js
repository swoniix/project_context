import { createContext, useState } from 'react';

export const CounterContext = createContext();

export function CounterProvider({ children }) {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState('light');

  return (
    <CounterContext.Provider value={{ count, setCount, theme, setTheme }}>
      {children}
    </CounterContext.Provider>
  )
}