/**
 * DAY 15: React Router
 * 
 * Topics covered:
 * 
 * - React Router setup
 *   Installing and configuring React Router for client-side routing in single-page
 *   applications. Wrapping the app with BrowserRouter to enable routing.
 * 
 * - Routes and Route
 *   Components that define which component to render based on the current URL path.
 *   Routes wraps multiple Route components, each mapping a path to a component.
 * 
 * - Link and NavLink
 *   Components for navigation that don't cause full page reloads. Link provides
 *   basic navigation, while NavLink adds active styling for the current route.
 * 
 * - useNavigate
 *   A hook that provides programmatic navigation, allowing you to navigate in response
 *   to user actions or events (e.g., after form submission or button click).
 * 
 * - useParams
 *   A hook that extracts URL parameters from the current route, useful for dynamic
 *   routes like /users/:id where you need to access the id parameter.
 * 
 * - Protected routes
 *   Routes that require authentication or certain conditions before allowing access.
 *   Typically implemented with conditional rendering or route guards.
 * 
 * - Nested routes
 *   Routes defined within other routes, creating hierarchical navigation structures.
 *   Allows for layouts with nested content, like a dashboard with multiple sections.
 */

import { BrowserRouter, Routes, Route, Link, NavLink, useNavigate, useParams } from 'react-router-dom';

function Home() {
  return (
    <div>
      <h2>Home Page</h2>
      <p>Welcome to the home page!</p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h2>About Page</h2>
      <p>This is the about page.</p>
    </div>
  );
}

function UserProfile() {
  const { userId } = useParams();
  return (
    <div>
      <h2>User Profile</h2>
      <p>Viewing profile for user: {userId}</p>
    </div>
  );
}

function Products() {
  const navigate = useNavigate();
  const products = [
    { id: 1, name: 'Product 1' },
    { id: 2, name: 'Product 2' },
    { id: 3, name: 'Product 3' }
  ];

  return (
    <div>
      <h2>Products</h2>
      <ul>
        {products.map(product => (
          <li key={product.id}>
            <button onClick={() => navigate(`/products/${product.id}`)}>
              {product.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProductDetail() {
  const { productId } = useParams();
  return (
    <div>
      <h2>Product Detail</h2>
      <p>Product ID: {productId}</p>
    </div>
  );
}

function Navigation() {
  return (
    <nav style={{
      padding: '1rem',
      background: '#f0f0f0',
      marginBottom: '2rem',
      display: 'flex',
      gap: '1rem'
    }}>
      <NavLink 
        to="/" 
        style={({ isActive }) => ({
          color: isActive ? 'blue' : 'black',
          textDecoration: 'none',
          fontWeight: isActive ? 'bold' : 'normal'
        })}
      >
        Home
      </NavLink>
      <NavLink 
        to="/about"
        style={({ isActive }) => ({
          color: isActive ? 'blue' : 'black',
          textDecoration: 'none',
          fontWeight: isActive ? 'bold' : 'normal'
        })}
      >
        About
      </NavLink>
      <NavLink 
        to="/products"
        style={({ isActive }) => ({
          color: isActive ? 'blue' : 'black',
          textDecoration: 'none',
          fontWeight: isActive ? 'bold' : 'normal'
        })}
      >
        Products
      </NavLink>
      <Link to="/users/123" style={{ marginLeft: 'auto', textDecoration: 'none' }}>
        User Profile
      </Link>
    </nav>
  );
}

function RouterApp() {
  return (
    <BrowserRouter>
      <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
        <h1>Day 15: React Router</h1>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:productId" element={<ProductDetail />} />
          <Route path="/users/:userId" element={<UserProfile />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default RouterApp;

