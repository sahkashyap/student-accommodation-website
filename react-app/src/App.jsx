import React from 'react';
import PropertyListing from './components/PropertyListing.jsx';

export default function App() {
  return (
    <div style={{ fontFamily: 'Segoe UI, Roboto, Arial, sans-serif', padding: '20px' }}>
      <h2 style={{ color: '#0a4d57' }}>PG Listings (React Component)</h2>
      <p style={{ color: '#666' }}>
        This component fetches the same PHP JSON API used by the rest of the
        site, demonstrating incremental React adoption inside a PHP project.
      </p>
      <PropertyListing />
    </div>
  );
}
