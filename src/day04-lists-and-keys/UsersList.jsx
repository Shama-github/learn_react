/**
 * DAY 4: Lists & Keys
 * 
 * Topics covered:
 * 
 * - Rendering lists
 *   Using JavaScript's map() method to transform arrays of data into arrays of React elements.
 *   Each item in the array becomes a JSX element.
 * 
 * - Keys and why they're important
 *   Special string attributes that help React identify which items have changed, been added,
 *   or removed. Keys should be unique among siblings and help React efficiently update the DOM.
 * 
 * - map() function
 *   JavaScript array method that creates a new array by calling a function on every element.
 *   Used to transform data arrays into React element arrays.
 * 
 * - Filtering lists
 *   Using array methods like filter() to display subsets of data based on certain criteria.
 *   Creates a new array with elements that pass the test.
 * 
 * - Conditional rendering in lists
 *   Showing or hiding list items based on conditions, or rendering different content
 *   for different items using conditional operators (ternary, &&, etc.).
 */

import { useState } from 'react';

const initialUsers = [
  { id: 1, name: 'Alice', age: 25, active: true },
  { id: 2, name: 'Bob', age: 30, active: false },
  { id: 3, name: 'Charlie', age: 28, active: true },
  { id: 4, name: 'Diana', age: 35, active: true },
];

function UsersList() {
  const [users, setUsers] = useState(initialUsers);
  const [filter, setFilter] = useState('all'); // all, active, inactive

  const filteredUsers = users.filter(user => {
    if (filter === 'active') return user.active;
    if (filter === 'inactive') return !user.active;
    return true;
  });

  const toggleActive = (id) => {
    setUsers(users.map(user => 
      user.id === id ? { ...user, active: !user.active } : user
    ));
  };

  return (
    <div className="container">
      <h1>Day 4: Lists & Keys</h1>

      <div className="mt-3">
        <label>
          Filter: 
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="ml-1 max-w-sm"
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </label>
      </div>

      <ul className="mt-3">
        {filteredUsers.map(user => (
          <li 
            key={user.id} 
            className={`card flex justify-between items-center mb-1 ${user.active ? 'bg-success-light' : 'bg-danger-light'}`}
          >
            <div>
              <strong>{user.name}</strong> - Age: {user.age}
              <span className={`ml-2 ${user.active ? 'text-success' : 'text-danger'}`}>
                {user.active ? '✓ Active' : '✗ Inactive'}
              </span>
            </div>
            <button onClick={() => toggleActive(user.id)}>
              Toggle
            </button>
          </li>
        ))}
      </ul>

      <div className="card alert alert-warning mt-3">
        <h3>Key Points:</h3>
        <ul>
          <li>Keys help React identify which items changed</li>
          <li>Use unique, stable IDs for keys</li>
          <li>Never use array index as key if list can reorder</li>
          <li>Keys should be unique among siblings</li>
        </ul>
      </div>
    </div>
  );
}

export default UsersList;

