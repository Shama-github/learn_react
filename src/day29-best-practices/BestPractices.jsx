/**
 * DAY 29: Best Practices
 * 
 * Topics covered:
 * 
 * - Code organization
 *   Structuring code in a logical, maintainable way. Organizing files, folders,
 *   and components to make the codebase easy to navigate and understand.
 * 
 * - Naming conventions
 *   Following consistent naming patterns for variables, functions, components,
 *   and files. Clear, descriptive names improve code readability and maintainability.
 * 
 * - Component patterns
 *   Best practices for component design: single responsibility, composition over
 *   inheritance, proper prop types, and reusable component patterns.
 * 
 * - Performance best practices
 *   Techniques for optimizing React applications: memoization, code splitting,
 *   lazy loading, avoiding unnecessary re-renders, and optimizing bundle size.
 * 
 * - Security considerations
 *   Protecting applications from common vulnerabilities: XSS attacks, CSRF,
 *   secure API calls, input validation, and handling sensitive data properly.
 * 
 * - Accessibility
 *   Making applications accessible to all users, including those using screen
 *   readers or keyboard navigation. Following WCAG guidelines and semantic HTML.
 */

function BestPractices() {
  return (
    <div className="container">
      <h1>Day 29: Best Practices</h1>

      <div className="card mt-3">
        <h2>Code Organization</h2>
        <ul>
          <li>Keep components small and focused</li>
          <li>Separate concerns (UI, logic, data)</li>
          <li>Use consistent folder structure</li>
          <li>Group related files together</li>
        </ul>
      </div>

      <div className="card alert alert-info mt-3">
        <h2>Naming Conventions</h2>
        <ul>
          <li>Components: PascalCase (e.g., UserProfile)</li>
          <li>Hooks: camelCase starting with "use" (e.g., useLocalStorage)</li>
          <li>Files: Match component name</li>
          <li>Variables: camelCase</li>
          <li>Constants: UPPER_SNAKE_CASE</li>
        </ul>
      </div>

      <div className="card alert alert-success mt-3">
        <h2>Component Patterns</h2>
        <ul>
          <li>Use functional components</li>
          <li>Extract reusable logic to custom hooks</li>
          <li>Compose components for complex UIs</li>
          <li>Use props for configuration</li>
          <li>Keep components pure when possible</li>
        </ul>
      </div>

      <div className="card alert alert-warning mt-3">
        <h2>Performance</h2>
        <ul>
          <li>Use React.memo for expensive components</li>
          <li>Memoize expensive calculations with useMemo</li>
          <li>Memoize callbacks with useCallback</li>
          <li>Lazy load routes and heavy components</li>
          <li>Optimize images and assets</li>
        </ul>
      </div>

      <div className="card alert alert-danger mt-3">
        <h2>Security</h2>
        <ul>
          <li>Never expose API keys in client code</li>
          <li>Sanitize user inputs</li>
          <li>Use HTTPS in production</li>
          <li>Validate data on both client and server</li>
          <li>Be careful with dangerouslySetInnerHTML</li>
        </ul>
      </div>

      <div className="card alert alert-info mt-3">
        <h2>Accessibility</h2>
        <ul>
          <li>Use semantic HTML</li>
          <li>Add alt text to images</li>
          <li>Ensure keyboard navigation</li>
          <li>Use ARIA labels when needed</li>
          <li>Test with screen readers</li>
        </ul>
      </div>
    </div>
  );
}

export default BestPractices;

