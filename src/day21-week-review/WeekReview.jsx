/**
 * DAY 21: Week Review
 * 
 * Topics covered:
 * 
 * - Review of concepts from days 1-20
 *   Consolidating and reinforcing all the React concepts learned so far, including
 *   hooks, state management, routing, performance, and architecture patterns.
 * 
 * - Building a comprehensive example
 *   Creating a complete example that demonstrates multiple concepts working together,
 *   showing how different React features complement each other in real applications.
 * 
 * - Combining multiple concepts
 *   Integrating various React concepts (hooks, context, routing, performance optimization)
 *   into a cohesive application, demonstrating how they work together in practice.
 */

import { useState, useEffect, useReducer, createContext, useContext } from 'react';

const AppContext = createContext();

function WeekReview() {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState('light');

  return (
    <AppContext.Provider value={{ theme, setTheme }}>
      <div style={{
        padding: '2rem',
        maxWidth: '1000px',
        margin: '0 auto',
        background: theme === 'light' ? '#fff' : '#333',
        color: theme === 'light' ? '#000' : '#fff',
        minHeight: '100vh'
      }}>
        <h1>Day 21: Week Review</h1>
        <p>This day combines concepts from the first 20 days!</p>
        
        <div style={{ marginTop: '2rem' }}>
          <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            Toggle Theme
          </button>
        </div>

        <div style={{ marginTop: '2rem', padding: '1rem', background: theme === 'light' ? '#f0f0f0' : '#444', borderRadius: '8px' }}>
          <h2>Concepts Covered So Far:</h2>
          <ul>
            <li>JSX & Components</li>
            <li>useState, useEffect, useRef</li>
            <li>Props & Lists</li>
            <li>Forms</li>
            <li>useReducer & Context</li>
            <li>Custom Hooks</li>
            <li>React Router</li>
            <li>Performance Optimization</li>
            <li>And more...</li>
          </ul>
        </div>
      </div>
    </AppContext.Provider>
  );
}

export default WeekReview;

