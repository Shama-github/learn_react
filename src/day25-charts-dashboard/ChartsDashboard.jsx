/**
 * DAY 25: Charts Dashboard
 * 
 * Topics covered:
 * 
 * - Chart.js integration
 *   Integrating Chart.js library with React to create interactive charts and graphs.
 *   Using react-chartjs-2 wrapper to use Chart.js components in React.
 * 
 * - Data visualization
 *   Displaying data in graphical formats (line charts, bar charts, pie charts, etc.)
 *   to make data more understandable and actionable. Transforming raw data into insights.
 * 
 * - Dashboard layout
 *   Creating comprehensive data dashboards with multiple visualizations, organizing
 *   charts in a grid layout, and designing intuitive information architecture.
 * 
 * - Multiple chart types
 *   Using different chart types (line, bar, pie, doughnut, radar) to represent
 *   different kinds of data effectively. Choosing the right chart for the data.
 */

import { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

function ChartsDashboard() {
  const [timeRange, setTimeRange] = useState('week');

  const lineData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Sales',
      data: [12, 19, 3, 5, 2, 3, 7],
      borderColor: 'rgb(75, 192, 192)',
      backgroundColor: 'rgba(75, 192, 192, 0.2)',
    }]
  };

  const barData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Revenue',
      data: [65, 59, 80, 81, 56, 55],
      backgroundColor: 'rgba(54, 162, 235, 0.6)',
    }]
  };

  const doughnutData = {
    labels: ['Desktop', 'Mobile', 'Tablet'],
    datasets: [{
      data: [60, 30, 10],
      backgroundColor: [
        'rgba(255, 99, 132, 0.6)',
        'rgba(54, 162, 235, 0.6)',
        'rgba(255, 206, 86, 0.6)',
      ],
    }]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
      <h1>Day 25: Charts Dashboard</h1>

      <div style={{ marginTop: '2rem', marginBottom: '1rem' }}>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          style={{ padding: '0.5rem' }}
        >
          <option value="week">Week</option>
          <option value="month">Month</option>
          <option value="year">Year</option>
        </select>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '2rem',
        marginTop: '2rem'
      }}>
        <div style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h2>Sales Trend</h2>
          <Line data={lineData} options={options} />
        </div>

        <div style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h2>Monthly Revenue</h2>
          <Bar data={barData} options={options} />
        </div>

        <div style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h2>Device Distribution</h2>
          <Doughnut data={doughnutData} options={options} />
        </div>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '8px' }}>
        <h3>Chart.js Features:</h3>
        <ul>
          <li><strong>Multiple chart types:</strong> Line, Bar, Doughnut, Pie, etc.</li>
          <li><strong>Responsive:</strong> Charts adapt to container size</li>
          <li><strong>Customizable:</strong> Colors, labels, tooltips</li>
          <li><strong>Interactive:</strong> Hover effects and tooltips</li>
        </ul>
      </div>
    </div>
  );
}

export default ChartsDashboard;

