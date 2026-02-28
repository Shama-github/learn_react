/**
 * DAY 19: Lazy Loading & Suspense
 * 
 * Topics covered:
 * 
 * - React.lazy
 *   A function that enables code splitting by dynamically importing components.
 *   Components are only loaded when they're needed, reducing initial bundle size.
 * 
 * - Suspense
 *   A component that lets you specify a fallback UI while waiting for lazy components
 *   to load. Wraps lazy-loaded components to handle loading states gracefully.
 * 
 * - Code splitting
 *   Dividing your code into smaller chunks that are loaded on demand. Reduces initial
 *   bundle size, improves load times, and allows users to only download what they need.
 * 
 * - Loading states
 *   Managing and displaying loading indicators while lazy components are being loaded.
 *   The Suspense fallback prop provides the loading UI.
 * 
 * - Error boundaries with lazy
 *   Using Error Boundaries to catch errors from lazy-loaded components, displaying
 *   fallback UI when components fail to load or render.
 */

import { lazy, Suspense, useState } from 'react';

// Lazy loaded components
const LazyComponent1 = lazy(() => import('./LazyComponent1'));
const LazyComponent2 = lazy(() => import('./LazyComponent2'));
const LazyComponent3 = lazy(() => import('./LazyComponent3'));

function LoadingFallback() {
  return (
    <div style={{
      padding: '2rem',
      textAlign: 'center',
      background: '#f0f0f0',
      borderRadius: '8px'
    }}>
      <p>Loading component...</p>
    </div>
  );
}

function LazySuspenseDemo() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>Day 19: Lazy Loading & Suspense</h1>

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        <button
          onClick={() => setActiveTab(1)}
          style={{
            padding: '0.5rem 1rem',
            background: activeTab === 1 ? '#007bff' : '#f0f0f0',
            color: activeTab === 1 ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Tab 1
        </button>
        <button
          onClick={() => setActiveTab(2)}
          style={{
            padding: '0.5rem 1rem',
            background: activeTab === 2 ? '#007bff' : '#f0f0f0',
            color: activeTab === 2 ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Tab 2
        </button>
        <button
          onClick={() => setActiveTab(3)}
          style={{
            padding: '0.5rem 1rem',
            background: activeTab === 3 ? '#007bff' : '#f0f0f0',
            color: activeTab === 3 ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Tab 3
        </button>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <Suspense fallback={<LoadingFallback />}>
          {activeTab === 1 && <LazyComponent1 />}
          {activeTab === 2 && <LazyComponent2 />}
          {activeTab === 3 && <LazyComponent3 />}
        </Suspense>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '8px' }}>
        <h3>Lazy Loading Benefits:</h3>
        <ul>
          <li><strong>Code splitting:</strong> Reduce initial bundle size</li>
          <li><strong>Performance:</strong> Load code only when needed</li>
          <li><strong>Suspense:</strong> Show loading states during code loading</li>
          <li><strong>Better UX:</strong> Faster initial page load</li>
          <li><strong>Route-based splitting:</strong> Split by routes for optimal loading</li>
        </ul>
      </div>
    </div>
  );
}

export default LazySuspenseDemo;

