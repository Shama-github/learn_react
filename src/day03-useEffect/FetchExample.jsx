/**
 * DAY 3: useEffect Hook
 * 
 * Topics covered:
 * 
 * - useEffect hook
 *   A React hook that handles side effects (data fetching, subscriptions, DOM manipulation)
 *   in functional components. It runs after the component renders.
 * 
 * - Dependency array
 *   An optional second parameter to useEffect that controls when the effect runs.
 *   Empty [] runs once on mount, no array runs on every render, [deps] runs when dependencies change.
 * 
 * - Cleanup functions
 *   Functions returned from useEffect that run when the component unmounts or before
 *   the effect runs again. Used to prevent memory leaks (e.g., canceling subscriptions, timers).
 * 
 * - Fetching data
 *   Using useEffect to make API calls and update component state with the fetched data.
 *   Typically combined with loading and error states.
 * 
 * - Side effects management
 *   Handling operations that affect something outside the component's scope, such as
 *   API calls, timers, subscriptions, or manual DOM manipulation.
 */

import { useState, useEffect } from 'react';

function FetchExample() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(1);

  useEffect(() => {
    setLoading(true);
    setError(null);
    
    // Simulate API call
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then(response => {
        if (!response.ok) throw new Error('Failed to fetch');
        return response.json();
      })
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [userId]); // Dependency array

  // Cleanup example
  useEffect(() => {
    const interval = setInterval(() => {
      console.log('Timer running...');
    }, 1000);

    return () => {
      clearInterval(interval);
      console.log('Cleanup: interval cleared');
    };
  }, []);

  if (loading) return <div className="container">Loading...</div>;
  if (error) return <div className="container">Error: {error}</div>;

  return (
    <div className="container">
      <h1>Day 3: useEffect Hook</h1>
      
      <div className="mt-3">
        <label>
          User ID: 
          <input 
            type="number" 
            value={userId} 
            onChange={(e) => setUserId(Number(e.target.value))}
            min="1"
            max="10"
            className="ml-1 max-w-sm"
          />
        </label>
      </div>

      {data && (
        <div className="card mt-3">
          <h2>{data.name}</h2>
          <p>Email: {data.email}</p>
          <p>Phone: {data.phone}</p>
          <p>Website: {data.website}</p>
        </div>
      )}

      <div className="card alert alert-info mt-3">
        <h3>useEffect Concepts:</h3>
        <ul>~
          <li>Runs after render</li>
          <li>Dependency array controls when it runs</li>
          <li>Cleanup function prevents memory leaks</li>
          <li>Perfect for API calls, subscriptions, timers</li>
        </ul>
      </div>
    </div>
  );
}

export default FetchExample;

