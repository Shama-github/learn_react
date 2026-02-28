/**
 * DAY 16: Global State Management
 * 
 * Topics covered:
 * 
 * - Context + useReducer pattern
 *   Combining Context API with useReducer to create a powerful global state management
 *   solution. Context provides access, useReducer provides predictable state updates.
 * 
 * - Global state architecture
 *   Designing how state is organized and accessed across the entire application.
 *   Deciding what should be global vs local state, and how to structure providers.
 * 
 * - State management patterns
 *   Best practices for managing state in large applications, including when to use
 *   Context, when to use external libraries (Redux, Zustand), and how to structure state.
 * 
 * - Combining multiple contexts
 *   Using multiple Context providers for different concerns (theme, auth, user data, etc.),
 *   keeping contexts focused and avoiding a single "god" context with everything.
 */

import { createContext, useContext, useReducer } from 'react';

// Global State Context
const AppContext = createContext();

const initialState = {
  user: null,
  cart: [],
  theme: 'light',
  notifications: []
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'ADD_TO_CART':
      return { ...state, cart: [...state.cart, action.payload] };
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(item => item.id !== action.payload) };
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [...state.notifications, action.payload] };
    case 'REMOVE_NOTIFICATION':
      return { ...state, notifications: state.notifications.filter(n => n.id !== action.payload) };
    default:
      return state;
  }
}

function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

function useAppState() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppState must be used within AppProvider');
  }
  return context;
}

function UserSection() {
  const { state, dispatch } = useAppState();

  const handleLogin = () => {
    dispatch({
      type: 'SET_USER',
      payload: { id: 1, name: 'John Doe', email: 'john@example.com' }
    });
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: { id: Date.now(), message: 'Logged in successfully!', type: 'success' }
    });
  };

  const handleLogout = () => {
    dispatch({ type: 'SET_USER', payload: null });
  };

  return (
    <div style={{ padding: '1rem', background: '#e8f4f8', borderRadius: '8px', marginBottom: '1rem' }}>
      <h3>User Section</h3>
      {state.user ? (
        <div>
          <p>Logged in as: {state.user.name}</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <button onClick={handleLogin}>Login</button>
      )}
    </div>
  );
}

function CartSection() {
  const { state, dispatch } = useAppState();

  const addItem = () => {
    const item = {
      id: Date.now(),
      name: `Product ${state.cart.length + 1}`,
      price: Math.floor(Math.random() * 100)
    };
    dispatch({ type: 'ADD_TO_CART', payload: item });
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: { id: Date.now(), message: `${item.name} added to cart!`, type: 'info' }
    });
  };

  return (
    <div style={{ padding: '1rem', background: '#e8f4f8', borderRadius: '8px', marginBottom: '1rem' }}>
      <h3>Cart ({state.cart.length} items)</h3>
      <button onClick={addItem}>Add Item</button>
      <ul>
        {state.cart.map(item => (
          <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
            <span>{item.name} - ${item.price}</span>
            <button onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ThemeToggle() {
  const { state, dispatch } = useAppState();
  return (
    <div style={{ padding: '1rem', background: '#e8f4f8', borderRadius: '8px', marginBottom: '1rem' }}>
      <h3>Theme: {state.theme}</h3>
      <button onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>
        Toggle Theme
      </button>
    </div>
  );
}

function Notifications() {
  const { state, dispatch } = useAppState();

  return (
    <div style={{ position: 'fixed', top: '1rem', right: '1rem', zIndex: 1000 }}>
      {state.notifications.map(notif => (
        <div
          key={notif.id}
          style={{
            padding: '1rem',
            marginBottom: '0.5rem',
            background: notif.type === 'success' ? '#d4edda' : '#d1ecf1',
            borderRadius: '4px',
            minWidth: '200px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <span>{notif.message}</span>
          <button
            onClick={() => dispatch({ type: 'REMOVE_NOTIFICATION', payload: notif.id })}
            style={{ marginLeft: '1rem' }}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

function GlobalStateApp() {
  return (
    <AppProvider>
      <div style={{
        padding: '2rem',
        maxWidth: '1000px',
        margin: '0 auto',
        minHeight: '100vh'
      }}>
        <h1>Day 16: Global State Management</h1>
        <Notifications />
        <UserSection />
        <CartSection />
        <ThemeToggle />
        <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '8px' }}>
          <h3>Global State Pattern:</h3>
          <ul>
            <li><strong>Context + useReducer:</strong> Powerful combination for global state</li>
            <li><strong>Single source of truth:</strong> All state in one place</li>
            <li><strong>Action-based updates:</strong> Predictable state changes</li>
            <li><strong>Scalable:</strong> Easy to add new state slices</li>
          </ul>
        </div>
      </div>
    </AppProvider>
  );
}

export default GlobalStateApp;

