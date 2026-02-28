/**
 * DAY 13: Custom Hooks
 * 
 * Topics covered:
 * 
 * - Creating custom hooks
 *   Extracting component logic into reusable functions that can be shared across
 *   multiple components. Custom hooks must start with "use" and can call other hooks.
 * 
 * - Reusable logic extraction
 *   Moving common logic out of components into custom hooks to reduce code duplication,
 *   improve maintainability, and make components cleaner and more focused.
 * 
 * - Custom hooks patterns
 *   Naming conventions (must start with "use"), best practices, and common patterns
 *   for creating effective custom hooks that follow React's rules of hooks.
 * 
 * - useLocalStorage hook
 *   A custom hook that syncs state with localStorage, automatically persisting data
 *   across browser sessions and loading it when the component mounts.
 * 
 * - useFetch hook
 *   A custom hook that encapsulates data fetching logic, including loading states,
 *   error handling, and data management, making API calls reusable across components.
 * 
 * - useToggle hook
 *   A simple custom hook for managing boolean state with a toggle function,
 *   reducing repetitive code for on/off, show/hide, or open/close patterns.
 */

import { useState, useEffect } from 'react';

// Custom hook: useLocalStorage
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}

// Custom hook: useToggle
function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = () => setValue(prev => !prev);
  return [value, toggle];
}

// Custom hook: useFetch
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;

    setLoading(true);
    fetch(url)
      .then(response => {
        if (!response.ok) throw new Error('Failed to fetch');
        return response.json();
      })
      .then(data => {
        setData(data);
        setError(null);
      })
      .catch(err => {
        setError(err.message);
        setData(null);
      })
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
}

// Component using custom hooks
function CustomHooksDemo() {
  const [name, setName] = useLocalStorage('userName', '');
  const [isDark, toggleDark] = useToggle(false);
  const [count, setCount] = useState(0);

  // Using useFetch (with mock data since API might not be available)
  const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts/8');

  return (
    <div style={{
      padding: '2rem',
      maxWidth: '800px',
      margin: '0 auto',
      background: isDark ? '#333' : '#fff',
      color: isDark ? '#fff' : '#000',
      minHeight: '100vh'
    }}>
      <h1>Day 13: Custom Hooks</h1>

      <div style={{ marginTop: '2rem' }}>
        <button onClick={toggleDark}>
          Toggle Theme (Custom Hook)
        </button>
      </div>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: isDark ? '#444' : '#f0f0f0', borderRadius: '8px' }}>
        <h2>useLocalStorage Hook</h2>
        <input
          type="text"
          placeholder="Enter name (saved to localStorage)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: '0.5rem', width: '100%', marginTop: '0.5rem' }}
        />
        <p>Value persists in localStorage: {name || '(empty)'}</p>
      </div>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: isDark ? '#444' : '#f0f0f0', borderRadius: '8px' }}>
        <h2>useFetch Hook</h2>
        {loading && <p>Loading...</p>}
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}
        {data && (
          <div>
            <h3>{data.title}</h3>
            <p>{data.body}</p>
          </div>
        )}
      </div>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: isDark ? '#444' : '#fff3cd', borderRadius: '8px' }}>
        <h3>Custom Hooks Benefits:</h3>
        <ul>
          <li><strong>Reusability:</strong> Share logic across components</li>
          <li><strong>Separation of concerns:</strong> Extract logic from UI</li>
          <li><strong>Testability:</strong> Test hooks independently</li>
          <li><strong>Composition:</strong> Combine multiple hooks</li>
          <li><strong>Naming:</strong> Must start with "use"</li>
        </ul>
      </div>
    </div>
  );
}

export default CustomHooksDemo;

