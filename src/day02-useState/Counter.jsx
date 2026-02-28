/**
 * DAY 2: useState Hook
 * 
 * Topics covered:
 * 
 * - useState hook
 *   A React hook that allows functional components to manage local state. It returns an array
 *   with the current state value and a function to update it: [state, setState] = useState(initialValue)
 * 
 * - State updates 
 *   The process of changing component state using the setter function. When state updates,
 *   React re-renders the component to reflect the new state.
 * 
 * - Multiple state variables
 *   You can use multiple useState calls to manage different pieces of state independently.
 *   Each state variable has its own setter function and can be updated separately.
 * 
 * - Functional updates
 *   Updating state using a function that receives the previous state value. Useful when the
 *   new state depends on the old state: setCount(prev => prev + 1)
 * 
 * - State with objects/arrays
 *   Managing complex data structures in state. Important to maintain immutability - always
 *   create new objects/arrays when updating, don't mutate existing ones directly.
 */

import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [theme, setTheme] = useState('light');

  const increment = () => setCount(count + step);
  const decrement = () => setCount(count - step);
  const reset = () => setCount(0);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className={`container max-w-md min-h-screen ${theme === 'dark' ? 'dark-theme' : ''}`}>
      <h1>Day 2: useState Hook</h1>
      
      <div className={`card mb-3 ${theme === 'dark' ? 'card-dark' : ''}`}>
        <h2 className="font-2xl text-center text-primary mb-3">
          {count}
        </h2>
        <div className="flex gap-2 justify-center mt-3">
          <button onClick={decrement}>−</button>
          <button onClick={increment}>+</button>
          <button onClick={reset} className="secondary">Reset</button>
        </div>
      </div>

      <div className={`card mb-3 ${theme === 'dark' ? 'card-dark' : ''}`}>
        <label className="block mb-1 font-medium">
          Step Size:
        </label>
        <input 
          type="number" 
          value={step} 
          onChange={(e) => setStep(Number(e.target.value))}
          min="1"
          className="max-w-sm"
        />
      </div>

      <div className="text-center">
        <button 
          onClick={toggleTheme}
          className={theme === 'light' ? 'outline' : ''}
        >
          {theme === 'light' ? '🌙' : '☀️'} Toggle Theme ({theme})
        </button>
      </div>
    </div>
  );
}

export default Counter;

