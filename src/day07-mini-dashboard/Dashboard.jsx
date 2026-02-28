/**
 * DAY 7: Mini Dashboard Project
 * 
 * Topics covered:
 * 
 * - Component composition
 *   Building complex UIs by combining smaller, reusable components together.
 *   Components can be nested and composed to create more sophisticated interfaces.
 * 
 * - Reusable components
 *   Creating components that can be used multiple times with different props.
 *   Makes code DRY (Don't Repeat Yourself) and easier to maintain.
 * 
 * - Data visualization basics
 *   Displaying data in visual formats like cards, charts, or lists.
 *   Transforming raw data into meaningful UI representations.
 * 
 * - State management across components
 *   Managing and sharing state between multiple components, either through
 *   props (lifting state up) or context, to keep components in sync.
 */

import { useState } from 'react';

function StatCard({ title, value, change, icon }) {
  return (
    <div className="card flex-1 min-w-200">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-secondary text-sm mt-0 mb-0">{title}</p>
          <h2 className="mb-1 mt-1">{value}</h2>
          <p className={`text-sm mt-0 mb-0 ${change >= 0 ? 'text-success' : 'text-danger'}`}>
            {change >= 0 ? '↑' : '↓'} {Math.abs(change)}%
          </p>
        </div>
        <div className="font-2xl">{icon}</div>
      </div>
    </div>
  );
}

function Dashboard() {
  const [stats] = useState({
    users: { value: 1248, change: 12 },
    revenue: { value: '$45,231', change: 8 },
    orders: { value: 342, change: -3 },
    growth: { value: '24%', change: 15 }
  });

  return (
    <div className="container">
      <h1>Day 7: Mini Dashboard</h1>

      <div className="flex gap-2 mt-3 flex-wrap">
        <StatCard 
          title="Total Users" 
          value={stats.users.value} 
          change={stats.users.change}
          icon="👥"
        />
        <StatCard 
          title="Revenue" 
          value={stats.revenue.value} 
          change={stats.revenue.change}
          icon="💰"
        />
        <StatCard 
          title="Orders" 
          value={stats.orders.value} 
          change={stats.orders.change}
          icon="📦"
        />
        <StatCard 
          title="Growth" 
          value={stats.growth.value} 
          change={stats.growth.change}
          icon="📈"
        />
      </div>

      <div className="card mt-3">
        <h2>Recent Activity</h2>
        <ul>
          {['User registration', 'New order', 'Payment received', 'Report generated'].map((activity, i) => (
            <li key={i}>{activity}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;

