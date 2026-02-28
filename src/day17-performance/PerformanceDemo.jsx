/**
 * DAY 17: Performance Optimization
 * 
 * Topics covered:
 * 
 * - React.memo
 *   A higher-order component that memoizes the result, preventing re-renders when
 *   props haven't changed. Only re-renders if props are different (shallow comparison).
 * 
 * - useMemo
 *   A hook that memoizes expensive calculations, only recalculating when dependencies
 *   change. Useful for computations that are costly and shouldn't run on every render.
 * 
 * - useCallback
 *   A hook that memoizes callback functions, preventing unnecessary re-renders of
 *   child components that receive the callback as a prop. Returns a memoized callback.
 * 
 * - Profiler
 *   React DevTools Profiler for identifying performance bottlenecks in your application.
 *   Helps measure component render times and identify what's causing slow renders.
 * 
 * - Code splitting concepts
 *   Dividing your code into smaller chunks that are loaded on demand, reducing initial
 *   bundle size and improving load times. Can be done with React.lazy() and Suspense.
 */

import { useState, useMemo, useCallback, memo } from 'react';

// Memoized component
const ExpensiveChild = memo(({ value, onUpdate }) => {
  console.log('ExpensiveChild rendered');
  return (
    <div style={{ padding: '1rem', background: '#e8f4f8', borderRadius: '4px', marginTop: '1rem' }}>
      <p>Value: {value}</p>
      <button onClick={onUpdate}>Update</button>
    </div>
  );
});

function PerformanceDemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [items] = useState(Array.from({ length: 10000 }, (_, i) => i));

  // Expensive calculation - memoized
  const expensiveValue = useMemo(() => {
    console.log('Computing expensive value...');
    return items.reduce((sum, item) => sum + item, 0);
  }, [items]);

  // Memoized callback
  const handleUpdate = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Day 17: Performance Optimization</h1>

      <div style={{ marginTop: '2rem' }}>
        <input
          type="text"
          placeholder="Type name (triggers re-render)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: '0.5rem', width: '100%' }}
        />
        <p>Name: {name}</p>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <p>Count: {count}</p>
        <button onClick={() => setCount(c => c + 1)}>Increment</button>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f0f0f0', borderRadius: '8px' }}>
        <h3>Expensive Calculation (Memoized)</h3>
        <p>Sum of 10,000 items: {expensiveValue}</p>
        <p style={{ fontSize: '0.875rem', color: '#666' }}>
          This calculation only runs when items change
        </p>
      </div>

      <ExpensiveChild value={count} onUpdate={handleUpdate} />

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '8px' }}>
        <h3>Performance Techniques:</h3>
        <ul>
          <li><strong>React.memo:</strong> Prevents re-renders if props haven't changed</li>
          <li><strong>useMemo:</strong> Memoizes expensive calculations</li>
          <li><strong>useCallback:</strong> Memoizes functions to prevent child re-renders</li>
          <li><strong>Code splitting:</strong> Lazy load components (see Day 19)</li>
          <li><strong>Virtualization:</strong> Render only visible items in long lists</li>
        </ul>
      </div>
    </div>
  );
}

export default PerformanceDemo;

