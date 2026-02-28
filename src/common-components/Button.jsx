// Reusable Button component
function Button({ children, variant = 'primary', onClick, ...props }) {
  const styles = {
    primary: { background: '#007bff', color: 'white' },
    secondary: { background: '#6c757d', color: 'white' },
    danger: { background: '#dc3545', color: 'white' }
  };

  return (
    <button
      onClick={onClick}
      style={{
        ...styles[variant],
        padding: '0.5rem 1rem',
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

export default Button;

