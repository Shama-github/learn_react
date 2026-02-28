/**
 * DAY 14: Rare Hooks
 * 
 * Topics covered:
 * 
 * - useId
 *   Generates unique IDs that are stable across server and client renders.
 *   Useful for accessibility attributes (aria-labelledby, htmlFor) and avoiding ID conflicts.
 * 
 * - useImperativeHandle
 *   Customizes the instance value exposed when using ref with forwardRef.
 *   Allows parent components to access specific methods or values from child components.
 * 
 * - useLayoutEffect
 *   Similar to useEffect, but runs synchronously after all DOM mutations.
 *   Useful for measuring DOM, performing animations, or when you need to read layout
 *   and synchronously re-render before the browser paints.
 * 
 * - useTransition
 *   Marks state updates as transitions, allowing React to keep the UI responsive
 *   during non-urgent updates. Returns [isPending, startTransition].
 * 
 * - useDeferredValue
 *   Defers updating a value, useful for keeping the UI responsive during expensive
 *   re-renders. The deferred value will "lag behind" the original value.
 * 
 * - useSyncExternalStore (optional)
 *   A hook for subscribing to external data sources, ensuring components stay
 *   in sync with external stores (like Redux, Zustand, or browser APIs).
 */

import { useState, useId, useLayoutEffect, useTransition, useDeferredValue, useRef, forwardRef, useImperativeHandle } from 'react';

// useId example
function LabeledInput() {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>Name: </label>
      <input id={id} type="text" />
    </div>
  );
}

// useImperativeHandle example
const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef();

  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current.focus();
    },
    getValue: () => {
      return inputRef.current.value;
    }
  }));

  return <input ref={inputRef} {...props} />;
});

// useLayoutEffect example
function LayoutEffectDemo() {
  const [width, setWidth] = useState(0);
  const divRef = useRef();

  useLayoutEffect(() => {
    // Runs synchronously after DOM mutations but before paint
    if (divRef.current) {
      setWidth(divRef.current.offsetWidth);
    }
  }, []);

  return (
    <div ref={divRef} style={{ padding: '1rem', background: '#e8f4f8', borderRadius: '4px' }}>
      <p>Width: {width}px (measured with useLayoutEffect)</p>
    </div>
  );
}

function RareHooksDemo() {
  const [count, setCount] = useState(0);
  const [isPending, startTransition] = useTransition();
  const [input, setInput] = useState('');
  const deferredInput = useDeferredValue(input);
  const inputRef = useRef();

  // Simulate expensive computation
  const items = [];
  for (let i = 0; i < 10000; i++) {
    items.push(<div key={i}>{deferredInput}</div>);
  }

  const handleClick = () => {
    startTransition(() => {
      setCount(c => c + 1);
    });
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>Day 14: Rare Hooks</h1>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f0f0f0', borderRadius: '8px' }}>
        <h2>useId</h2>
        <p>Generates unique IDs for accessibility:</p>
        <LabeledInput />
      </div>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f0f0f0', borderRadius: '8px' }}>
        <h2>useImperativeHandle</h2>
        <CustomInput ref={inputRef} placeholder="Type here..." />
        <div style={{ marginTop: '1rem' }}>
          <button onClick={() => inputRef.current?.focus()}>Focus Input</button>
          <button onClick={() => alert(inputRef.current?.getValue())} style={{ marginLeft: '0.5rem' }}>
            Get Value
          </button>
        </div>
      </div>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f0f0f0', borderRadius: '8px' }}>
        <h2>useLayoutEffect</h2>
        <p>Runs synchronously after DOM mutations:</p>
        <LayoutEffectDemo />
      </div>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f0f0f0', borderRadius: '8px' }}>
        <h2>useTransition</h2>
        <p>Mark updates as non-urgent:</p>
        <button onClick={handleClick} disabled={isPending}>
          Count: {count} {isPending && '(updating...)'}
        </button>
      </div>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f0f0f0', borderRadius: '8px' }}>
        <h2>useDeferredValue</h2>
        <p>Defer updates for better performance:</p>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type to see deferred value..."
          style={{ padding: '0.5rem', width: '100%' }}
        />
        <p>Input: {input}</p>
        <p>Deferred: {deferredInput}</p>
        <p style={{ fontSize: '0.875rem', color: '#666' }}>
          (Deferred value updates after urgent updates complete)
        </p>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '8px' }}>
        <h3>Rare Hooks Summary:</h3>
        <ul>
          <li><strong>useId:</strong> Generate unique IDs for accessibility</li>
          <li><strong>useImperativeHandle:</strong> Expose methods to parent via ref</li>
          <li><strong>useLayoutEffect:</strong> Synchronous effect after DOM mutations</li>
          <li><strong>useTransition:</strong> Mark non-urgent state updates</li>
          <li><strong>useDeferredValue:</strong> Defer value updates for performance</li>
        </ul>
      </div>
    </div>
  );
}

export default RareHooksDemo;

