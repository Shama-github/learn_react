/**
 * DAY 1: React Basics & JSX
 * 
 * Topics covered:
 * 
 * - JSX syntax and rules
 *   JSX (JavaScript XML) is a syntax extension that allows you to write HTML-like code in JavaScript.
 *   Rules: Must return a single parent element (or Fragment), use className instead of class,
 *   use camelCase for event handlers, and use {} for JavaScript expressions.
 * 
 * - Component structure
 *   Components are the building blocks of React apps. They are reusable pieces of UI that can be
 *   composed together. A component is a JavaScript function that returns JSX.
 * 
 * - Basic rendering
 *   Rendering is the process of displaying React components in the browser. React efficiently
 *   updates the DOM when component state or props change.
 * 
 * - Inline styles and className
 *   Inline styles are CSS styles applied directly to JSX elements using JavaScript objects.
 *   className is the JSX attribute used instead of 'class' (reserved word) to apply CSS classes.
 * 
 * - Event handlers
 *   Functions that respond to user interactions (clicks, form submissions, etc.). In React,
 *   event handlers are passed as props to JSX elements using camelCase (onClick, onChange, etc.).
 */

import { useState } from 'react';

function AppDay1() {
  const [name, setName] = useState('React Learner');
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log('Button clicked');
    setCount(count + 1);
  };

  return (
    <div className="container max-w-lg">
      <h1>Day 1: React Basics & JSX</h1>
      <p className="font-large mb-4">
        Welcome, <strong className="text-primary">{name}</strong>! 👋
      </p>
      
      <div className="card text-center mb-3">
        <h2 className="font-xl text-primary mb-2">
          {count}
        </h2>
        <button onClick={handleClick}>
          Click me! ✨
        </button>
      </div>

      <div className="card alert alert-info">
        <h2>JSX Rules:</h2>
        <ul>
          <li>✓ Return single parent element (or Fragment)</li>
          <li>✓ Use className instead of class</li>
          <li>✓ Use camelCase for event handlers</li>
          <li>✓ Use {'{}'} for JavaScript expressions</li>
        </ul>
      </div>
    </div>
  );
}

export default AppDay1;

