import './App.css';
import { useContext } from 'react';
import { CounterProvider, CounterContext } from './GlobalContext';
import { Counter, Counter2, Theme } from './components/Counter/Counter';

// Context — это способ передавать данные сразу всем компонентам, без props

function AppContent() {
  const { theme } = useContext(CounterContext);

  return (
    <div className={`App ${theme}`}>
      <h1>Текущая тема: {theme === 'light' ? 'светлая' : 'темная'}</h1>
      <Theme />
      <Counter />
      <Counter2 />
    </div>
  );
}

function App() {
  return (
    <CounterProvider>
      <AppContent />
    </CounterProvider>
  );
}

export default App;
