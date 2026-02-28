/**
 * DAY 8: Expense Tracker Project
 * 
 * Topics covered:
 * 
 * - useState with complex state
 *   Managing state that contains objects or arrays, requiring careful handling
 *   to maintain immutability when updating nested data structures.
 * 
 * - useEffect for localStorage
 *   Using useEffect to persist data in the browser's localStorage, saving state
 *   on changes and loading it when the component mounts.
 * 
 * - CRUD operations
 *   Create, Read, Update, and Delete operations for managing data.
 *   Essential patterns for any data-driven application.
 * 
 * - Filtering and calculations
 *   Using array methods (filter, reduce, map) to process and display data,
 *   such as calculating totals or filtering by categories.
 */

import { useState, useEffect } from 'react';

function ExpenseTracker() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('food');
  const [filter, setFilter] = useState('all');

  // Save to localStorage whenever expenses change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (e) => {
    e.preventDefault();
    if (!description || !amount) return;

    const newExpense = {
      id: Date.now(),
      description,
      amount: parseFloat(amount),
      category,
      date: new Date().toLocaleDateString()
    };

    setExpenses([...expenses, newExpense]);
    setDescription('');
    setAmount('');
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  const filteredExpenses = filter === 'all' 
    ? expenses 
    : expenses.filter(exp => exp.category === filter);

  const total = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Day 8: Expense Tracker</h1>

      <div style={{
        marginTop: '2rem',
        padding: '1.5rem',
        background: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h2>Total: ${total.toFixed(2)}</h2>
      </div>

      <form onSubmit={addExpense} style={{ marginTop: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ flex: 2, padding: '0.5rem' }}
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{ flex: 1, padding: '0.5rem' }}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ padding: '0.5rem' }}
          >
            <option value="food">Food</option>
            <option value="transport">Transport</option>
            <option value="entertainment">Entertainment</option>
            <option value="bills">Bills</option>
            <option value="other">Other</option>
          </select>
          <button type="submit" style={{ padding: '0.5rem 1rem' }}>
            Add
          </button>
        </div>
      </form>

      <div style={{ marginTop: '1rem' }}>
        <label>
          Filter: 
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            style={{ marginLeft: '0.5rem', padding: '0.25rem' }}
          >
            <option value="all">All</option>
            <option value="food">Food</option>
            <option value="transport">Transport</option>
            <option value="entertainment">Entertainment</option>
            <option value="bills">Bills</option>
            <option value="other">Other</option>
          </select>
        </label>
      </div>

      <ul style={{ listStyle: 'none', padding: 0, marginTop: '2rem' }}>
        {filteredExpenses.map(expense => (
          <li 
            key={expense.id}
            style={{
              padding: '1rem',
              marginBottom: '0.5rem',
              background: 'white',
              borderRadius: '4px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
            }}
          >
            <div>
              <strong>{expense.description}</strong>
              <p style={{ margin: '0.25rem 0', color: '#666', fontSize: '0.875rem' }}>
                {expense.category} • {expense.date}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
                ${expense.amount.toFixed(2)}
              </span>
              <button 
                onClick={() => deleteExpense(expense.id)}
                style={{ padding: '0.25rem 0.5rem', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseTracker;

