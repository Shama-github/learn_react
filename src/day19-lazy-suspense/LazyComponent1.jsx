function LazyComponent1() {
  return (
    <div style={{ padding: '2rem', background: '#e8f4f8', borderRadius: '8px' }}>
      <h2>Lazy Component 1</h2>
      <p>This component was loaded lazily using React.lazy()</p>
    </div>
  );
}

export default LazyComponent1;

