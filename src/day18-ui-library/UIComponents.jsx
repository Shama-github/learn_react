/**
 * DAY 18: UI Component Library
 * 
 * Topics covered:
 * 
 * - Reusable UI components
 *   Creating a collection of reusable, consistent UI components that can be used
 *   throughout the application. Components should be flexible and configurable via props.
 * 
 * - Component composition
 *   Building complex components from simpler ones, using composition patterns like
 *   children, render props, or compound components for maximum flexibility.
 * 
 * - Button, Card, Modal components
 *   Common UI components that form the foundation of most applications. These components
 *   should be well-designed, accessible, and follow design system principles.
 * 
 * - Design system basics
 *   Establishing consistent design patterns, colors, typography, spacing, and component
 *   styles across the application. Creates a cohesive look and feel.
 */

import { useState } from 'react';

// Button component
function Button({ children, variant = 'primary', size = 'medium', onClick, ...props }) {
  const styles = {
    primary: { background: '#007bff', color: 'white' },
    secondary: { background: '#6c757d', color: 'white' },
    danger: { background: '#dc3545', color: 'white' },
    success: { background: '#28a745', color: 'white' }
  };

  const sizes = {
    small: { padding: '0.25rem 0.5rem', fontSize: '0.875rem' },
    medium: { padding: '0.5rem 1rem', fontSize: '1rem' },
    large: { padding: '0.75rem 1.5rem', fontSize: '1.25rem' }
  };

  return (
    <button
      onClick={onClick}
      style={{
        ...styles[variant],
        ...sizes[size],
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        ...props.style
      }}
      {...props}
    >
      {children}
    </button>
  );
}

// Card component
function Card({ title, children, footer, ...props }) {
  return (
    <div
      style={{
        background: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        overflow: 'hidden',
        ...props.style
      }}
      {...props}
    >
      {title && (
        <div style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
        </div>
      )}
      <div style={{ padding: '1rem' }}>{children}</div>
      {footer && (
        <div style={{ padding: '1rem', borderTop: '1px solid #eee', background: '#f8f9fa' }}>
          {footer}
        </div>
      )}
    </div>
  );
}

// Modal component
function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'white',
          borderRadius: '8px',
          padding: '2rem',
          maxWidth: '500px',
          width: '90%',
          maxHeight: '90vh',
          overflow: 'auto'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ margin: 0 }}>{title}</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function UIComponents() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>Day 18: UI Component Library</h1>

      <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
        <Card title="Button Variants">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="success">Success</Button>
          </div>
        </Card>

        <Card title="Button Sizes">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Button size="small">Small</Button>
            <Button size="medium">Medium</Button>
            <Button size="large">Large</Button>
          </div>
        </Card>

        <Card 
          title="Card Component"
          footer={<Button variant="primary" size="small">Action</Button>}
        >
          <p>This is a reusable Card component with title, content, and footer sections.</p>
        </Card>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <Button variant="primary" onClick={() => setModalOpen(true)}>
          Open Modal
        </Button>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Modal Example"
      >
        <p>This is a reusable Modal component. Click outside or the × button to close.</p>
        <div style={{ marginTop: '1rem' }}>
          <Button variant="primary" onClick={() => setModalOpen(false)}>
            Close
          </Button>
        </div>
      </Modal>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '8px' }}>
        <h3>Component Library Principles:</h3>
        <ul>
          <li><strong>Reusability:</strong> Components should work in multiple contexts</li>
          <li><strong>Composition:</strong> Build complex UIs from simple components</li>
          <li><strong>Props API:</strong> Clear, consistent prop interfaces</li>
          <li><strong>Styling:</strong> Flexible styling options</li>
          <li><strong>Accessibility:</strong> Built-in a11y features</li>
        </ul>
      </div>
    </div>
  );
}

export default UIComponents;

