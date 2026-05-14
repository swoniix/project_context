import './Counter.css';
import { useContext } from 'react';
import { CounterContext } from '../../GlobalContext';

export function Counter() {
  const { count, setCount } = useContext(CounterContext);

  function incr() {
    setCount(count + 1)
  }
  function derc() {
    setCount(count - 1)
  }


  return (
    <div>
      <h1>Counter1: {count}</h1>
      <button onClick={incr}>+</button>
      <button onClick={derc}>-</button>
    </div>
  );
}

export function Counter2() {
  const { count, setCount } = useContext(CounterContext);

  function incr() {
    setCount(count + 10)
  }
  function derc() {
    setCount(count - 10)
  }

  return (
    <div>
      <h1>Counter2: {count}</h1>
      <button onClick={incr}>+</button>
      <button onClick={derc}>-</button>
    </div>
  );
}
export function Theme() {
  const { theme, setTheme } = useContext(CounterContext);

  return (
    <div>
      <label>
        <input
          type="radio"
          name="theme"
          checked={theme === 'light'}
          onChange={() => setTheme('light')}
        />
        Light
      </label>

      <label>
        <input
          type="radio"
          name="theme"
          checked={theme === 'dark'}
          onChange={() => setTheme('dark')}
        />
        Dark
      </label>
    </div>
  );
}