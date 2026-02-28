/**
 * DAY 12: Context API
 * 
 * Topics covered:
 * 
 * - useContext hook
 *   A hook that allows components to consume values from a React Context without
 *   prop drilling. Provides access to context values in functional components.
 * 
 * - createContext
 *   A function that creates a Context object, which can be used to share values
 *   across the component tree without passing props at every level.
 * 
 * - Provider pattern
 *   Wrapping components with a Context Provider to make context values available
 *   to all child components. The Provider accepts a 'value' prop that is shared.
 * 
 * - Context for theme/auth
 *   Common use cases for Context, such as managing theme (light/dark mode) or
 *   user authentication state that needs to be accessed by many components.
 * 
 * - Avoiding prop drilling
 *   Using Context to pass data through the component tree without manually passing
 *   props at every level, making code cleaner and more maintainable.
 */

import { createContext, useContext, useState } from 'react';

// Create contexts
const ThemeContext = createContext();
const AuthContext = createContext();

// Theme Provider
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Auth Provider
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (username) => {
    setUser({ username, id: Date.now() });
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hooks
function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

// Components using context
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button 
      onClick={toggleTheme}
      style={{
        padding: '0.5rem 1rem',
        background: theme === 'light' ? '#333' : '#fff',
        color: theme === 'light' ? '#fff' : '#333',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
      }}
    >
      Toggle Theme ({theme})
    </button>
  );
}

function UserProfile() {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <p>Please log in</p>;
  }

  return (
    <div>
      <p>Welcome, {user.username}!</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

function LoginForm() {
  const { login } = useAuth();
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      login(username);
      setUsername('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ padding: '0.5rem', marginRight: '0.5rem' }}
      />
      <button type="submit">Login</button>
    </form>
  );
}

function ContextApp() {
  const { theme } = useTheme();

  return (
    <div style={{
      padding: '2rem',
      maxWidth: '800px',
      margin: '0 auto',
      background: theme === 'light' ? '#fff' : '#333',
      color: theme === 'light' ? '#000' : '#fff',
      minHeight: '100vh'
    }}>
      <h1>Day 12: Context API</h1>

      <div style={{ marginTop: '2rem' }}>
        <ThemeToggle />
      </div>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: theme === 'light' ? '#f0f0f0' : '#444', borderRadius: '8px' }}>
        <h2>Authentication</h2>
        <LoginForm />
        <div style={{ marginTop: '1rem' }}>
          <UserProfile />
        </div>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: theme === 'light' ? '#fff3cd' : '#664d03', borderRadius: '8px' }}>
        <h3>Context API Benefits:</h3>
        <ul>
          <li><strong>No prop drilling:</strong> Share data without passing through every component</li>
          <li><strong>Global state:</strong> Perfect for theme, auth, language</li>
          <li><strong>Provider pattern:</strong> Wrap app with providers</li>
          <li><strong>Custom hooks:</strong> Create hooks for easier context access</li>
          <li><strong>Multiple contexts:</strong> Use multiple contexts for different concerns</li>
        </ul>
      </div>
    </div>
  );
}

// Wrap with providers
function ContextAppWrapper() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ContextApp />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default ContextAppWrapper;

