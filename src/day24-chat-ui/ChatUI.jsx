/**
 * DAY 24: Chat UI
 * 
 * Topics covered:
 * 
 * - Real-time UI patterns
 *   Building UIs that update in real-time, providing instant feedback to users.
 *   Patterns for handling live data updates, notifications, and synchronized state.
 * 
 * - WebSocket concepts (mock)
 *   Understanding WebSocket protocol for bidirectional communication (mock implementation).
 *   Enables real-time features like chat, notifications, and live updates.
 * 
 * - Message handling
 *   Managing message state, displaying messages in chronological order, handling
 *   new messages, and maintaining message history in a chat interface.
 * 
 * - Optimistic UI updates
 *   Updating the UI immediately before the server confirms the action, providing
 *   instant feedback. If the action fails, the UI can be rolled back.
 * 
 * - Scroll management
 *   Automatically scrolling to the bottom when new messages arrive, maintaining
 *   scroll position, and handling user-initiated scrolls to prevent auto-scroll interruption.
 */

import { useState, useEffect, useRef } from 'react';

function ChatUI() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello!', sender: 'other', timestamp: new Date() },
    { id: 2, text: 'Hi there!', sender: 'me', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Simulate receiving messages
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setMessages(prev => [...prev, {
          id: Date.now(),
          text: 'This is a simulated message',
          sender: 'other',
          timestamp: new Date()
        }]);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Optimistic update
    const newMessage = {
      id: Date.now(),
      text: input,
      sender: 'me',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInput('');

    // Simulate server response
    setTimeout(() => {
      setMessages(prev => prev.map(msg =>
        msg.id === newMessage.id
          ? { ...msg, status: 'sent' }
          : msg
      ));
    }, 500);
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <h1>Day 24: Chat UI</h1>

      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '1rem',
        background: '#f0f0f0',
        borderRadius: '8px',
        marginTop: '1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        {messages.map(message => (
          <div
            key={message.id}
            style={{
              alignSelf: message.sender === 'me' ? 'flex-end' : 'flex-start',
              maxWidth: '70%',
              padding: '0.75rem 1rem',
              background: message.sender === 'me' ? '#007bff' : 'white',
              color: message.sender === 'me' ? 'white' : 'black',
              borderRadius: '18px',
              boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
            }}
          >
            <p style={{ margin: 0 }}>{message.text}</p>
            <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.75rem', opacity: 0.7 }}>
              {message.timestamp.toLocaleTimeString()}
            </p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          style={{
            flex: 1,
            padding: '0.75rem',
            border: '1px solid #ddd',
            borderRadius: '20px',
            fontSize: '1rem'
          }}
        />
        <button
          type="submit"
          style={{
            padding: '0.75rem 1.5rem',
            background: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '20px',
            cursor: 'pointer'
          }}
        >
          Send
        </button>
      </form>

      <div style={{ marginTop: '1rem', padding: '1rem', background: '#fff3cd', borderRadius: '8px', fontSize: '0.875rem' }}>
        <p><strong>Features:</strong> Optimistic UI updates, auto-scroll, real-time simulation</p>
      </div>
    </div>
  );
}

export default ChatUI;

