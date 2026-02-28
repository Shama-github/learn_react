/**
 * DAY 10: Notes App (useRef)
 * 
 * Topics covered:
 * 
 * - useRef hook
 *   A hook that returns a mutable ref object that persists across renders.
 *   Useful for accessing DOM elements or storing mutable values without causing re-renders.
 * 
 * - Direct DOM manipulation
 *   Accessing and modifying DOM elements directly using refs, which is sometimes
 *   necessary for things like scrolling, focusing, or measuring elements.
 * 
 * - Focus management
 *   Programmatically controlling which element has focus, useful for accessibility
 *   and improving user experience (e.g., focusing input after adding an item).
 * 
 * - Previous value tracking
 *   Using useRef to store the previous value of a prop or state, useful for
 *   comparing current and previous values without causing re-renders.
 * 
 * - Uncontrolled inputs with refs
 *   Using refs to access input values instead of managing them with state.
 *   Useful when you only need the value on submit, not on every keystroke.
 */

import { useState, useRef, useEffect } from 'react';

function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');
  const inputRef = useRef(null);
  const noteCountRef = useRef(0);
  const prevNotesLengthRef = useRef(0);

  // Track previous notes length
  useEffect(() => {
    prevNotesLengthRef.current = notes.length;
  }, [notes.length]);

  const addNote = () => {
    if (!newNote.trim()) return;

    const note = {
      id: Date.now(),
      text: newNote,
      createdAt: new Date().toLocaleString()
    };

    setNotes([...notes, note]);
    setNewNote('');
    noteCountRef.current += 1;
    
    // Auto-focus input after adding
    inputRef.current?.focus();
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Day 10: Notes App (useRef)</h1>

      <div style={{
        marginTop: '2rem',
        padding: '1rem',
        background: '#e8f4f8',
        borderRadius: '8px',
        marginBottom: '1rem'
      }}>
        <p><strong>Notes added this session:</strong> {noteCountRef.current}</p>
        <p><strong>Previous notes count:</strong> {prevNotesLengthRef.current}</p>
        <p><strong>Current notes count:</strong> {notes.length}</p>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <input
            ref={inputRef}
            type="text"
            placeholder="Add a note..."
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addNote()}
            style={{
              flex: 1,
              padding: '0.75rem',
              fontSize: '1rem',
              border: '2px solid #ddd',
              borderRadius: '4px'
            }}
          />
          <button 
            onClick={addNote}
            style={{
              padding: '0.75rem 1.5rem',
              background: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            Add Note
          </button>
        </div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        {notes.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666' }}>No notes yet. Add one above!</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {notes.map(note => (
              <div
                key={note.id}
                style={{
                  padding: '1.5rem',
                  background: 'white',
                  borderRadius: '8px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'start'
                }}
              >
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontSize: '1.1rem' }}>{note.text}</p>
                  <p style={{ margin: '0.5rem 0 0 0', color: '#666', fontSize: '0.875rem' }}>
                    {note.createdAt}
                  </p>
                </div>
                <button
                  onClick={() => deleteNote(note.id)}
                  style={{
                    marginLeft: '1rem',
                    padding: '0.5rem 1rem',
                    background: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '8px' }}>
        <h3>useRef Use Cases:</h3>
        <ul>
          <li><strong>DOM references:</strong> Access DOM elements directly</li>
          <li><strong>Focus management:</strong> Auto-focus inputs</li>
          <li><strong>Previous values:</strong> Track previous state/props</li>
          <li><strong>Mutable values:</strong> Store values that don't trigger re-renders</li>
          <li><strong>Counters/timers:</strong> Store values across renders</li>
        </ul>
      </div>
    </div>
  );
}

export default NotesApp;

