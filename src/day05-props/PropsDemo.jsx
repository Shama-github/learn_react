/**
 * DAY 5: Props
 * 
 * Topics covered:
 * 
 * - Passing props
 *   The mechanism for passing data from parent components to child components.
 *   Props make components reusable and configurable.
 * 
 * - Default props
 *   Default values assigned to props when they are not provided by the parent component.
 *   Can be set using default parameters in function components.
 * 
 * - PropTypes (concept)
 *   A way to document and validate the types of props a component expects.
 *   Helps catch bugs and serves as documentation (requires prop-types package).
 * 
 * - Props destructuring
 *   Extracting specific props from the props object using destructuring syntax.
 *   Makes code cleaner: function User({ name, age }) instead of function User(props).
 * 
 * - Children prop
 *   A special prop that contains the content passed between opening and closing
 *   component tags. Allows for component composition.
 * 
 * - Prop drilling
 *   The process of passing props through multiple levels of components.
 *   Can become cumbersome in deep component trees - Context API can help avoid this.
 */

import { useState } from 'react';

// Child component receiving props
function UserCard({ name, age, email, isActive = true, onToggle }) {
  return (
    <div className={`card ${isActive ? 'bg-success-light' : 'bg-danger-light'}`}>
      <h3>{name}</h3>
      <p>Age: {age}</p>
      <p>Email: {email}</p>
      <p>Status: {isActive ? 'Active' : 'Inactive'}</p>
      {onToggle && (
        <button onClick={onToggle}>
          Toggle Status
        </button>
      )}
    </div>
  );
}

// Component with children prop
function Card({ title, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

function PropsDemo() {
  const [user1Active, setUser1Active] = useState(true);
  const [user2Active, setUser2Active] = useState(false);

  return (
    <div className="container">
      <h1>Day 5: Props</h1>

      <Card title="User Cards">
        <div className="flex flex-wrap">
          <UserCard
            name="Alice"
            age={25}
            email="alice@example.com"
            isActive={user1Active}
            onToggle={() => setUser1Active(!user1Active)}
          />
          <UserCard
            name="Bob"
            age={30}
            email="bob@example.com"
            isActive={user2Active}
            onToggle={() => setUser2Active(!user2Active)}
          />
          <UserCard
            name="Charlie"
            age={28}
            email="charlie@example.com"
            // isActive uses default value (true)
          />
        </div>
      </Card>

      <Card title="Props Concepts">
        <ul>
          <li><strong>Props are read-only:</strong> Components receive props, they don't modify them</li>
          <li><strong>Default props:</strong> Use default parameters for optional props</li>
          <li><strong>Children prop:</strong> Special prop for passing JSX content</li>
          <li><strong>Prop destructuring:</strong> Extract props directly in function parameters</li>
          <li><strong>Prop drilling:</strong> Passing props through multiple levels (we'll solve this with Context later)</li>
        </ul>
      </Card>
    </div>
  );
}

export default PropsDemo;

