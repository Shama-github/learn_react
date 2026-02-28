/**
 * DAY 23: CRUD Blog App
 * 
 * Topics covered:
 * 
 * - Full CRUD operations
 *   Create, Read, Update, and Delete operations for managing data. Essential patterns
 *   for any data-driven application, allowing users to manage resources completely.
 * 
 * - json-server integration
 *   Using json-server to create a mock REST API from a JSON file for development
 *   and testing. Provides a quick backend without setting up a real server.
 * 
 * - API service layer
 *   Organizing API calls into a dedicated service layer, separating data fetching
 *   logic from components. Makes API calls reusable and easier to maintain.
 * 
 * - Form handling
 *   Managing form inputs, validation, and submission for creating and updating
 *   resources. Includes controlled components, error handling, and success feedback.
 * 
 * - Data fetching patterns
 *   Best practices for fetching data in React, including using useEffect, managing
 *   loading and error states, and handling async operations properly.
 */

import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3001/posts';

function BlogApp() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingPost, setEditingPost] = useState(null);
  const [formData, setFormData] = useState({ title: '', body: '' });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get(API_URL);
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
      // Fallback to mock data
      setPosts([
        { id: 1, title: 'Sample Post 1', body: 'This is a sample post body.' },
        { id: 2, title: 'Sample Post 2', body: 'This is another sample post.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingPost) {
        await axios.put(`${API_URL}/${editingPost.id}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      setFormData({ title: '', body: '' });
      setEditingPost(null);
      fetchPosts();
    } catch (error) {
      console.error('Error saving post:', error);
      alert('Note: json-server not running. Using mock data.');
    }
  };

  const handleEdit = (post) => {
    setEditingPost(post);
    setFormData({ title: post.title, body: post.body });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchPosts();
    } catch (error) {
      console.error('Error deleting post:', error);
      setPosts(posts.filter(p => p.id !== id));
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>Day 23: CRUD Blog App</h1>

      <form onSubmit={handleSubmit} style={{ marginTop: '2rem', padding: '1.5rem', background: '#f0f0f0', borderRadius: '8px' }}>
        <h2>{editingPost ? 'Edit Post' : 'Create Post'}</h2>
        <div style={{ marginBottom: '1rem' }}>
          <input
            type="text"
            placeholder="Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
            required
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <textarea
            placeholder="Body"
            value={formData.body}
            onChange={(e) => setFormData({ ...formData, body: e.target.value })}
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem', minHeight: '100px' }}
            required
          />
        </div>
        <button type="submit" style={{ padding: '0.5rem 1rem', marginRight: '0.5rem' }}>
          {editingPost ? 'Update' : 'Create'}
        </button>
        {editingPost && (
          <button type="button" onClick={() => { setEditingPost(null); setFormData({ title: '', body: '' }); }}>
            Cancel
          </button>
        )}
      </form>

      <div style={{ marginTop: '2rem' }}>
        <h2>Posts</h2>
        {posts.length === 0 ? (
          <p>No posts yet. Create one above!</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {posts.map(post => (
              <div key={post.id} style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h3>{post.title}</h3>
                <p>{post.body}</p>
                <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => handleEdit(post)}>Edit</button>
                  <button onClick={() => handleDelete(post.id)} style={{ background: '#dc3545', color: 'white' }}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '8px' }}>
        <p><strong>Note:</strong> To use json-server, run: <code>npm run server</code></p>
        <p>Make sure to create a <code>db.json</code> file with initial data.</p>
      </div>
    </div>
  );
}

export default BlogApp;

