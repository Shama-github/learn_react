/**
 * DAY 20: Folder Structure & Architecture
 * 
 * Topics covered:
 * 
 * - Project organization
 *   Structuring your React project in a logical, maintainable way. Organizing files
 *   and folders to make the codebase easy to navigate and understand.
 * 
 * - Folder structure patterns
 *   Common patterns for organizing React projects: feature-based (by feature/domain),
 *   type-based (by file type), or hybrid approaches. Each has pros and cons.
 * 
 * - Component organization
 *   How to organize components within folders, including when to create subfolders,
 *   how to group related components, and where to place shared components.
 * 
 * - File naming conventions
 *   Standard naming patterns for files and components (PascalCase for components,
 *   camelCase for utilities, kebab-case for folders). Consistency improves maintainability.
 * 
 * - Best practices
 *   Industry-standard approaches to organizing React projects, including separation
 *   of concerns, co-location of related files, and scalable architecture patterns.
 */

function FolderStructure() {
  return (
    <div className="container">
      <h1>Day 20: Folder Structure & Architecture</h1>

      <div className="card mt-3">
        <h2>Recommended Folder Structure</h2>
        <pre>
{`src/
├── components/          # Reusable components
│   ├── Button/
│   │   ├── Button.jsx
│   │   ├── Button.test.jsx
│   │   └── Button.module.css
│   └── Card/
│       └── Card.jsx
├── pages/              # Page components
│   ├── Home.jsx
│   └── About.jsx
├── hooks/              # Custom hooks
│   ├── useLocalStorage.js
│   └── useFetch.js
├── context/            # Context providers
│   └── AppContext.jsx
├── utils/              # Utility functions
│   └── helpers.js
├── services/           # API services
│   └── api.js
├── assets/             # Static assets
│   ├── images/
│   └── fonts/
└── App.jsx`}
        </pre>
      </div>

      <div className="card alert alert-info mt-3">
        <h2>Alternative: Feature-Based Structure</h2>
        <pre>
{`src/
├── features/
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── context/
│   ├── dashboard/
│   │   ├── components/
│   │   └── hooks/
│   └── products/
│       ├── components/
│       └── services/
├── shared/             # Shared across features
│   ├── components/
│   ├── hooks/
│   └── utils/
└── App.jsx`}
        </pre>
      </div>

      <div className="card alert alert-warning mt-3">
        <h3>Best Practices:</h3>
        <ul>
          <li><strong>Co-location:</strong> Keep related files together</li>
          <li><strong>Consistency:</strong> Use consistent naming conventions</li>
          <li><strong>Scalability:</strong> Structure should scale with project</li>
          <li><strong>Clarity:</strong> Structure should be self-documenting</li>
          <li><strong>Separation:</strong> Separate concerns (UI, logic, data)</li>
        </ul>
      </div>
    </div>
  );
}

export default FolderStructure;

