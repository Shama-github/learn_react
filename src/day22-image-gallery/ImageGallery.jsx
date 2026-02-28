/**
 * DAY 22: Image Gallery + Infinite Scroll
 * 
 * Topics covered:
 * 
 * - Infinite scroll implementation
 *   Loading more content automatically as the user scrolls down, providing a seamless
 *   browsing experience without pagination. Triggers data fetching when user nears bottom.
 * 
 * - Intersection Observer API
 *   A browser API for efficiently detecting when elements enter or leave the viewport.
 *   Perfect for implementing infinite scroll, lazy loading, and scroll-triggered animations.
 * 
 * - Image loading optimization
 *   Techniques for improving image loading performance, including lazy loading, proper
 *   sizing, format optimization, and placeholder images to improve perceived performance.
 * 
 * - Lazy loading images
 *   Loading images only when they're about to enter the viewport, reducing initial
 *   page load time and bandwidth usage. Images load just before they're needed.
 */

import { useState, useEffect, useRef } from 'react';

function ImageGallery() {
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const observerTarget = useRef(null);

  // Generate mock images
  const loadImages = (pageNum) => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const newImages = Array.from({ length: 10 }, (_, i) => ({
        id: (pageNum - 1) * 10 + i + 1,
        url: `https://picsum.photos/300/300?random=${(pageNum - 1) * 10 + i + 1}`,
        title: `Image ${(pageNum - 1) * 10 + i + 1}`
      }));
      setImages(prev => [...prev, ...newImages]);
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    loadImages(page);
  }, [page]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) {
          setPage(prev => prev + 1);
        }
      },
      { threshold: 1.0 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [loading]);

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Day 22: Image Gallery + Infinite Scroll</h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '1rem',
        marginTop: '2rem'
      }}>
        {images.map(image => (
          <div
            key={image.id}
            style={{
              position: 'relative',
              paddingBottom: '100%',
              background: '#f0f0f0',
              borderRadius: '8px',
              overflow: 'hidden'
            }}
          >
            <img
              src={image.url}
              alt={image.title}
              loading="lazy"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
          </div>
        ))}
      </div>

      <div ref={observerTarget} style={{ height: '20px', marginTop: '2rem' }} />

      {loading && (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          Loading more images...
        </div>
      )}

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '8px' }}>
        <h3>Infinite Scroll Techniques:</h3>
        <ul>
          <li><strong>Intersection Observer:</strong> Detect when user reaches bottom</li>
          <li><strong>Lazy loading:</strong> Load images as they come into view</li>
          <li><strong>Pagination:</strong> Load data in chunks</li>
          <li><strong>Performance:</strong> Only render visible items</li>
        </ul>
      </div>
    </div>
  );
}

export default ImageGallery;

