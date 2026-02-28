/**
 * DAY 11: Advanced Todo App (useReducer)
 * 
 * Topics covered:
 * 
 * - useReducer hook
 *   A hook for managing complex state logic, similar to Redux's reducer pattern.
 *   Better than useState when state logic involves multiple sub-values or complex updates.
 *   Returns [state, dispatch] where dispatch sends actions to update state.
 * 
 * - Complex state logic
 *   Managing state that requires multiple related updates or depends on previous
 *   state in complex ways. useReducer makes these updates more predictable.
 * 
 * - Action types
 *   Standardized strings or objects that describe what happened (e.g., 'ADD_TODO',
 *   'TOGGLE_TODO'). Makes state updates explicit and easier to debug.
 * 
 * - Reducer pattern
 *   A function that takes the current state and an action, and returns the new state.
 *   This pattern makes state updates predictable, testable, and easier to reason about.
 * 
 * - State management patterns
 *   Best practices for organizing and updating state in React applications,
 *   including when to use useState vs useReducer vs Context.
 */

import { useReducer, useState } from 'react';

const initialState = {
  todos: [],
  filter: 'all' // all, active, completed
};

function todoReducer(state, action) {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, {
          id: Date.now(),
          text: action.payload,
          completed: false,
          createdAt: new Date().toISOString()
        }]
      };
    
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      };
    
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload)
      };
    
    case 'SET_FILTER':
      return {
        ...state,
        filter: action.payload
      };
    
    case 'CLEAR_COMPLETED':
      return {
        ...state,
        todos: state.todos.filter(todo => !todo.completed)
      };
    
    default:
      return state;
  }
}

function TodoReducer() {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [inputValue, setInputValue] = useState('');

  const filteredTodos = state.todos.filter(todo => {
    if (state.filter === 'active') return !todo.completed;
    if (state.filter === 'completed') return todo.completed;
    return true;
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    dispatch({ type: 'ADD_TODO', payload: inputValue });
    setInputValue('');
  };

  const stats = {
    total: state.todos.length,
    active: state.todos.filter(t => !t.completed).length,
    completed: state.todos.filter(t => t.completed).length
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Day 11: Advanced Todo (useReducer)</h1>

      <div style={{
        marginTop: '2rem',
        padding: '1rem',
        background: '#e8f4f8',
        borderRadius: '8px',
        display: 'flex',
        gap: '2rem'
      }}>
        <div><strong>Total:</strong> {stats.total}</div>
        <div><strong>Active:</strong> {stats.active}</div>
        <div><strong>Completed:</strong> {stats.completed}</div>
      </div>

      <form onSubmit={handleAdd} style={{ marginTop: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <input
            type="text"
            placeholder="What needs to be done?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            style={{
              flex: 1,
              padding: '0.75rem',
              fontSize: '1rem',
              border: '2px solid #ddd',
              borderRadius: '4px'
            }}
          />
          <button 
            type="submit"
            style={{
              padding: '0.75rem 1.5rem',
              background: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Add
          </button>
        </div>
      </form>

      <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
        {['all', 'active', 'completed'].map(filter => (
          <button
            key={filter}
            onClick={() => dispatch({ type: 'SET_FILTER', payload: filter })}
            style={{
              padding: '0.5rem 1rem',
              background: state.filter === filter ? '#007bff' : '#f0f0f0',
              color: state.filter === filter ? 'white' : 'black',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              textTransform: 'capitalize'
            }}
          >
            {filter}
          </button>
        ))}
        {stats.completed > 0 && (
          <button
            onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}
            style={{
              padding: '0.5rem 1rem',
              background: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Clear Completed
          </button>
        )}
      </div>

      <ul style={{ listStyle: 'none', padding: 0, marginTop: '2rem' }}>
        {filteredTodos.map(todo => (
          <li
            key={todo.id}
            style={{
              padding: '1rem',
              marginBottom: '0.5rem',
              background: 'white',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
              textDecoration: todo.completed ? 'line-through' : 'none',
              opacity: todo.completed ? 0.6 : 1
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
            />
            <span style={{ flex: 1 }}>{todo.text}</span>
            <button
              onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })}
              style={{
                padding: '0.25rem 0.5rem',
                background: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {filteredTodos.length === 0 && (
        <p style={{ textAlign: 'center', color: '#666', marginTop: '2rem' }}>
          No todos {state.filter !== 'all' ? `(${state.filter})` : ''}
        </p>
      )}

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '8px' }}>
        <h3>useReducer Benefits:</h3>
        <ul>
          <li><strong>Complex state:</strong> Better for multiple sub-values</li>
          <li><strong>Predictable updates:</strong> All updates go through reducer</li>
          <li><strong>Action-based:</strong> Clear action types for debugging</li>
          <li><strong>Testable:</strong> Reducer is pure function</li>
          <li><strong>Scalable:</strong> Easy to add new actions</li>
        </ul>
      </div>
    </div>
  );
}

export default TodoReducer;

