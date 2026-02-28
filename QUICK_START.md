# 🚀 Quick Start Guide

## Creating a New Project

To create a new Vite + React project from scratch:

1. **Create the project**:
   ```bash
   npm create vite@latest my-react-app
   # or
   yarn create vite my-react-app
   # or
   pnpm create vite my-react-app
   ```

2. **Select React framework** when prompted:
   - Choose "React" from the framework options
   - Choose "JavaScript" or "TypeScript" as preferred

3. **Navigate to project directory**:
   ```bash
   cd my-react-app
   ```

4. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

5. **Start the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

6. **Open your browser** to the URL shown (usually `http://localhost:5173`)

## Getting Started (Existing Project)

1. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** to the URL shown (usually `http://localhost:5173`)

## Switching Between Days

1. Open `src/App.jsx`
2. Find the day you want to work on
3. Uncomment that day's import and component
4. Comment out the current day
5. Save the file - the app will automatically reload!

### Example: Switch to Day 2

```jsx
// Comment out Day 1
// import Day01App from './day01-basics/AppDay1';

// Uncomment Day 2
import Day02App from './day02-useState/Counter';

function App() {
  return <Day02App />;  // Change this too
}
```

## Running json-server (for Day 23)

In a separate terminal:
```bash
npm run server
```

This starts a mock API server at `http://localhost:3001`

## Project Structure

- Each day has its own folder in `src/`
- Each folder contains:
  - Main component file(s)
  - README.md explaining the concepts
  - Any additional files needed

## Common Issues

### Port already in use
Change the port in `vite.config.js` or kill the process using the port.

### Module not found
Make sure you've run `npm install` and the import path is correct.

### json-server not working
Make sure `db.json` exists in the root directory and the server is running.

## Next Steps

1. Start with **Day 1** and work sequentially
2. Read each day's README for context
3. Experiment with the code
4. Build your own projects!

## 📚 Topics Covered (with Definitions)

### Foundations (Days 1-6)

#### Day 1: React Basics & JSX
- **JSX (JavaScript XML)**: A syntax extension that allows you to write HTML-like code in JavaScript. JSX makes React components more readable and expressive.
- **Component Structure**: The basic building blocks of React applications. Components are reusable pieces of UI that can be composed together.
- **Basic Rendering**: The process of displaying React components in the browser using `ReactDOM.render()` or the root element.
- **Inline Styles**: CSS styles applied directly to JSX elements using JavaScript objects instead of CSS classes.
- **className**: The JSX attribute used instead of `class` (which is a reserved word in JavaScript) to apply CSS classes to elements.
- **Event Handlers**: Functions that respond to user interactions like clicks, form submissions, and keyboard input.
- **Conditional Rendering**: Displaying different UI based on certain conditions using JavaScript operators like `&&`, ternary operators, or if statements.

#### Day 2: useState Hook
- **useState Hook**: A React hook that allows functional components to manage local state. It returns an array with the current state value and a function to update it.
- **State Updates**: The process of changing component state, which triggers a re-render of the component.
- **Multiple State Variables**: Using multiple `useState` calls to manage different pieces of state independently.
- **Functional Updates**: Updating state using a function that receives the previous state value, useful when the new state depends on the old state.
- **State with Objects and Arrays**: Managing complex data structures in state, including proper immutability practices.
- **State Batching**: React's optimization that groups multiple state updates into a single re-render for better performance.

#### Day 3: useEffect Hook
- **useEffect Hook**: A React hook that handles side effects (data fetching, subscriptions, DOM manipulation) in functional components.
- **Dependency Array**: An optional second parameter to `useEffect` that controls when the effect runs. Empty array `[]` runs once on mount, no array runs on every render, and `[deps]` runs when dependencies change.
- **Cleanup Functions**: Functions returned from `useEffect` that run when the component unmounts or before the effect runs again, preventing memory leaks.
- **Fetching Data**: Using `useEffect` to make API calls and update component state with the fetched data.
- **Side Effects Management**: Handling operations that affect something outside the component's scope (API calls, timers, subscriptions).
- **Common useEffect Patterns**: Standard ways to use `useEffect` for different scenarios like data fetching, subscriptions, and cleanup.

#### Day 4: Lists & Keys
- **Rendering Lists with map()**: Using JavaScript's `map()` method to transform arrays of data into arrays of React elements.
- **Keys**: Special string attributes that help React identify which items have changed, been added, or removed. Keys should be unique among siblings.
- **Filtering Lists**: Using array methods like `filter()` to display subsets of data based on certain criteria.
- **Conditional Rendering in Lists**: Showing or hiding list items based on conditions, or rendering different content for different items.
- **List Item Updates**: How React efficiently updates lists when items are added, removed, or modified.

#### Day 5: Props
- **Passing Props**: The mechanism for passing data from parent components to child components, making components reusable and configurable.
- **Default Props**: Default values assigned to props when they are not provided by the parent component.
- **Props Destructuring**: Extracting specific props from the props object using destructuring syntax for cleaner code.
- **Children Prop**: A special prop that contains the content passed between opening and closing component tags.
- **Prop Drilling**: The process of passing props through multiple levels of components, which can become cumbersome in deep component trees.
- **Props vs State**: Understanding when to use props (data passed down) versus state (data managed within a component).

#### Day 6: Forms
- **Controlled Components**: Form inputs whose value is controlled by React state, creating a single source of truth.
- **Uncontrolled Components**: Form inputs that maintain their own internal state, typically using refs to access their values.
- **Form Validation**: Checking user input to ensure it meets certain criteria before submission.
- **Multiple Inputs Management**: Techniques for handling forms with many inputs, including using a single state object or multiple state variables.
- **Form Submission Handling**: Processing form data when the user submits, including preventing default browser behavior.
- **useRef for Form Inputs**: Using the `useRef` hook to access DOM elements directly, useful for uncontrolled components.

### Projects & Hooks (Days 7-14)

#### Day 7: Mini Dashboard Project
- **Component Composition**: Building complex UIs by combining smaller, reusable components.
- **State Management in Projects**: Organizing and managing state across multiple components in a real application.

#### Day 8: Expense Tracker
- **localStorage Integration**: Persisting data in the browser's local storage so it survives page refreshes.
- **Combining Multiple Hooks**: Using `useState`, `useEffect`, and other hooks together to build complete features.

#### Day 9: Movie Search App
- **API Integration**: Making HTTP requests to external APIs to fetch and display data.
- **Debouncing**: Delaying API calls until the user stops typing, reducing unnecessary network requests and improving performance.

#### Day 10: Notes App
- **useRef Hook**: A hook that returns a mutable ref object that persists across renders, useful for accessing DOM elements or storing mutable values.

#### Day 11: Advanced Todo App (useReducer)
- **useReducer Hook**: A hook for managing complex state logic, similar to Redux's reducer pattern. Better than `useState` when state logic involves multiple sub-values or complex update logic.
- **Complex State Logic**: Managing state that requires multiple related updates or depends on previous state in complex ways.
- **Action Types and Payloads**: Standardized objects that describe state changes, with a type (what happened) and payload (data for the change).
- **Reducer Pattern**: A function that takes the current state and an action, and returns the new state. This pattern makes state updates predictable and testable.
- **State Management Patterns**: Best practices for organizing and updating state in React applications.

#### Day 12: Context API
- **useContext Hook**: A hook that allows components to consume values from a React Context without prop drilling.
- **createContext**: A function that creates a Context object, which can be used to share values across the component tree.
- **Provider Pattern**: Wrapping components with a Context Provider to make context values available to all child components.
- **Context for Theme and Authentication**: Common use cases for Context, such as managing theme (light/dark mode) or user authentication state.
- **Avoiding Prop Drilling**: Using Context to pass data through the component tree without manually passing props at every level.
- **Multiple Contexts**: Using multiple Context providers for different concerns (theme, auth, language, etc.).

#### Day 13: Custom Hooks
- **Creating Custom Hooks**: Extracting component logic into reusable functions that can be shared across multiple components.
- **Reusable Logic Extraction**: Moving common logic out of components into custom hooks to reduce code duplication.
- **Custom Hooks Patterns**: Naming conventions (must start with "use") and best practices for creating custom hooks.
- **useLocalStorage Hook**: A custom hook that syncs state with localStorage, persisting data across sessions.
- **useFetch Hook**: A custom hook that encapsulates data fetching logic, including loading and error states.
- **useToggle Hook**: A simple custom hook for managing boolean state with a toggle function.

#### Day 14: Rare Hooks
- **useId Hook**: Generates unique IDs that are stable across server and client renders, useful for accessibility attributes.
- **useLayoutEffect Hook**: Similar to `useEffect`, but runs synchronously after all DOM mutations, useful for measuring DOM or performing animations.
- **useTransition Hook**: Marks state updates as transitions, allowing React to keep the UI responsive during non-urgent updates.
- **useDeferredValue Hook**: Defers updating a value, useful for keeping the UI responsive during expensive re-renders.
- **useImperativeHandle Hook**: Customizes the instance value exposed when using `ref` with `forwardRef`, allowing parent components to access child methods.

### Advanced Topics (Days 15-21)

#### Day 15: React Router
- **React Router Setup**: Installing and configuring React Router for client-side routing in single-page applications.
- **Routes and Route**: Components that define which component to render based on the current URL path.
- **Link and NavLink**: Components for navigation that don't cause full page reloads. `NavLink` adds active styling.
- **useNavigate Hook**: A hook that provides programmatic navigation, allowing you to navigate in response to user actions or events.
- **useParams Hook**: A hook that extracts URL parameters from the current route, useful for dynamic routes.
- **Protected Routes**: Routes that require authentication or certain conditions before allowing access.
- **Nested Routes**: Routes defined within other routes, creating hierarchical navigation structures.

#### Day 16: Global State Management
- **Global State**: State that needs to be accessed by multiple components across the application, not just parent-child relationships.
- **State Management Libraries**: Tools like Redux, Zustand, or Jotai for managing complex global state.
- **State Management Patterns**: Best practices for organizing and accessing global state in large applications.

#### Day 17: Performance Optimization
- **React.memo**: A higher-order component that memoizes the result, preventing re-renders when props haven't changed.
- **useMemo Hook**: A hook that memoizes expensive calculations, only recalculating when dependencies change.
- **useCallback Hook**: A hook that memoizes callback functions, preventing unnecessary re-renders of child components.
- **Profiler**: React DevTools Profiler for identifying performance bottlenecks in your application.
- **Code Splitting**: Dividing your code into smaller chunks that are loaded on demand, reducing initial bundle size.
- **Virtualization**: Rendering only visible items in long lists, improving performance for large datasets.

#### Day 18: UI Component Library
- **Component Library Design**: Creating a collection of reusable, consistent UI components.
- **Component Composition**: Building complex components from simpler ones.
- **Design System**: Establishing consistent design patterns, colors, typography, and spacing across components.

#### Day 19: Lazy Loading & Suspense
- **Lazy Loading**: Loading components only when they're needed, reducing initial bundle size and improving load times.
- **React.lazy()**: A function that enables code splitting by dynamically importing components.
- **Suspense**: A component that lets you specify a fallback UI while waiting for lazy components to load.
- **Error Boundaries**: Components that catch JavaScript errors anywhere in the child component tree and display fallback UI.

#### Day 20: Folder Structure & Architecture
- **Project Organization**: Best practices for organizing files and folders in React applications.
- **Component Architecture**: Patterns for structuring components, including container/presentational patterns.
- **Feature-Based Structure**: Organizing code by features rather than by file type.

#### Day 21: Week Review
- **Concept Consolidation**: Reviewing and reinforcing previously learned concepts.
- **Best Practices Recap**: Summarizing important patterns and practices covered so far.

### Real-World Projects (Days 22-30)

#### Day 22: Image Gallery + Infinite Scroll
- **Infinite Scroll**: Loading more content as the user scrolls down, providing a seamless browsing experience.
- **Intersection Observer API**: A browser API for efficiently detecting when elements enter or leave the viewport.

#### Day 23: CRUD Blog App
- **CRUD Operations**: Create, Read, Update, and Delete operations for managing data.
- **json-server**: A tool for creating a mock REST API from a JSON file for development and testing.
- **API Integration**: Connecting frontend applications with backend APIs.

#### Day 24: Chat UI
- **Optimistic Updates**: Updating the UI immediately before the server confirms the action, providing instant feedback.
- **Real-time UI Patterns**: Techniques for building responsive, interactive user interfaces.

#### Day 25: Charts Dashboard
- **Data Visualization**: Displaying data in graphical formats using libraries like Chart.js.
- **Dashboard Design**: Creating comprehensive data dashboards with multiple visualizations.

#### Day 26: Deployment
- **Production Builds**: Creating optimized, minified versions of your application for deployment.
- **Deployment Platforms**: Services like Vercel, Netlify, or GitHub Pages for hosting React applications.
- **Environment Variables**: Managing configuration that differs between development and production.

#### Day 27: Full App
- **Application Architecture**: Combining all learned concepts into a complete, production-ready application.
- **Full-Stack Integration**: Connecting frontend React apps with backend services.

#### Day 28: AI & Cursor for Development
- **AI-Assisted Development**: Using AI tools to accelerate development and improve code quality.
- **Development Workflow**: Integrating AI tools into your development process.

#### Day 29: Best Practices
- **Code Quality**: Writing clean, maintainable, and readable code.
- **Performance Best Practices**: Optimizing applications for speed and efficiency.
- **Security Considerations**: Protecting applications from common vulnerabilities.
- **Testing Strategies**: Approaches to testing React applications.

#### Day 30: Finale & Next Steps
- **Learning Path Forward**: Guidance on continuing your React journey.
- **Advanced Topics**: Introduction to more advanced React concepts and ecosystem tools.
- **Project Ideas**: Suggestions for building your own projects to reinforce learning.

Happy coding! 🎉

