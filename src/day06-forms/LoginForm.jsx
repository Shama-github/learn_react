/**
 * DAY 6: Forms
 * 
 * Topics covered:
 * 
 * - Controlled components
 *   Form inputs whose value is controlled by React state. The input value is bound to state,
 *   and changes update state, creating a single source of truth.
 * 
 * - Uncontrolled components
 *   Form inputs that maintain their own internal state. Typically use refs to access
 *   their values when needed, rather than managing state for each input.
 * 
 * - Form validation
 *   Checking user input to ensure it meets certain criteria before submission.
 *   Can be done in real-time or on submit, with error messages displayed to users.
 * 
 * - Multiple inputs
 *   Techniques for handling forms with many inputs, including using a single state object
 *   or multiple state variables. Can use computed property names for dynamic updates.
 * 
 * - Form submission
 *   Processing form data when the user submits, including preventing default browser behavior
 *   with event.preventDefault() and handling the form data.
 * 
 * - useRef for forms
 *   Using the useRef hook to access DOM elements directly, useful for uncontrolled components
 *   or when you need to focus inputs, measure elements, or access values without re-renders.
 */

import { useState, useRef } from 'react';

function LoginForm() {
  // Controlled inputs
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Uncontrolled input (using ref)
  const usernameRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Get uncontrolled input value
    const username = usernameRef.current?.value;
    
    console.log('Form submitted:', { ...formData, username });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="container max-w-lg">
      <h1>Day 6: Forms</h1>

      <form onSubmit={handleSubmit}>
        <div className="card mb-3">
          {/* Uncontrolled input */}
          <div className="mb-3">
            <label className="block mb-1 font-medium">
              Username (Uncontrolled):
            </label>
            <input
              type="text"
              ref={usernameRef}
              defaultValue=""
              placeholder="Enter username"
            />
          </div>

          {/* Controlled inputs */}
          <div className="mb-3">
            <label className="block mb-1 font-medium">
              Email (Controlled):
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && (
              <span className="error-text">
                {errors.email}
              </span>
            )}
          </div>

          <div className="mb-3">
            <label className="block mb-1 font-medium">
              Password (Controlled):
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className={errors.password ? 'input-error' : ''}
            />
            {errors.password && (
              <span className="error-text">
                {errors.password}
              </span>
            )}
          </div>

          <div className="mb-3">
            <label className="flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
              />
              <span>Remember me</span>
            </label>
          </div>

          <button type="submit" className="w-full">
            Submit
          </button>
        </div>
      </form>

      {submitted && (
        <div className="alert alert-success mb-3">
          ✅ Form submitted successfully!
        </div>
      )}

      <div className="card alert alert-info">
        <h3>Form Concepts:</h3>
        <ul>
          <li><strong>Controlled:</strong> Value controlled by React state</li>
          <li><strong>Uncontrolled:</strong> Value managed by DOM (use ref)</li>
          <li><strong>Validation:</strong> Check values before submission</li>
          <li><strong>Multiple inputs:</strong> Use object state with name attributes</li>
        </ul>
      </div>
    </div>
  );
}

export default LoginForm;

