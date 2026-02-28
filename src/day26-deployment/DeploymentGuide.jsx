/**
 * DAY 26: Deployment
 * 
 * Topics covered:
 * 
 * - Build process
 *   Creating optimized, minified production builds of your React application.
 *   The build process compiles, bundles, and optimizes code for production deployment.
 * 
 * - Environment variables
 *   Managing configuration that differs between development and production environments
 *   (API URLs, keys, feature flags). Using .env files and Vite's environment variable system.
 * 
 * - Vercel deployment
 *   Deploying React applications to Vercel, a platform optimized for frontend frameworks.
 *   Includes automatic builds, preview deployments, and global CDN distribution.
 * 
 * - Netlify deployment
 *   Deploying React applications to Netlify, another popular hosting platform.
 *   Supports continuous deployment, form handling, and serverless functions.
 * 
 * - Build optimization
 *   Techniques for optimizing production builds: code splitting, tree shaking,
 *   minification, compression, and asset optimization to improve load times.
 */

function DeploymentGuide() {
  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>Day 26: Deployment</h1>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f0f0f0', borderRadius: '8px' }}>
        <h2>Build Process</h2>
        <pre style={{
          background: '#fff',
          padding: '1rem',
          borderRadius: '4px',
          overflow: 'auto'
        }}>
{`# Build for production
npm run build

# Preview production build
npm run preview`}
        </pre>
      </div>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#e8f4f8', borderRadius: '8px' }}>
        <h2>Environment Variables</h2>
        <p>Create a <code>.env</code> file:</p>
        <pre style={{
          background: '#fff',
          padding: '1rem',
          borderRadius: '4px',
          overflow: 'auto'
        }}>
{`VITE_API_URL=https://api.example.com
VITE_API_KEY=your-api-key`}
        </pre>
        <p>Access in code: <code>import.meta.env.VITE_API_URL</code></p>
      </div>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#d4edda', borderRadius: '8px' }}>
        <h2>Vercel Deployment</h2>
        <ol>
          <li>Install Vercel CLI: <code>npm i -g vercel</code></li>
          <li>Run: <code>vercel</code></li>
          <li>Follow prompts</li>
          <li>Or connect GitHub repo in Vercel dashboard</li>
        </ol>
      </div>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#d1ecf1', borderRadius: '8px' }}>
        <h2>Netlify Deployment</h2>
        <ol>
          <li>Install Netlify CLI: <code>npm i -g netlify-cli</code></li>
          <li>Build: <code>npm run build</code></li>
          <li>Deploy: <code>netlify deploy --prod --dir=dist</code></li>
          <li>Or drag & drop dist folder in Netlify dashboard</li>
        </ol>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '8px' }}>
        <h3>Deployment Checklist:</h3>
        <ul>
          <li>✓ Test production build locally</li>
          <li>✓ Set environment variables</li>
          <li>✓ Configure build settings</li>
          <li>✓ Set up custom domain (optional)</li>
          <li>✓ Enable HTTPS</li>
          <li>✓ Test deployed app</li>
        </ul>
      </div>
    </div>
  );
}

export default DeploymentGuide;

