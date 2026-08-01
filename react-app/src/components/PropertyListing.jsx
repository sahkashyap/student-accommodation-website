import React, { useState, useEffect } from 'react';

/**
 * PropertyListing — React component
 *
 * Fetches property data from the PHP backend (api/properties.php) and
 * renders a filterable card grid using React state, mirroring the
 * vanilla-JS listing on index.php but built as a reusable component.
 *
 * Embedding note: to use this inside the existing PHP pages instead of
 * running it standalone, run `npm run build` in react-app/, then include
 * the generated script + link tags from react-app/dist/ into index.php,
 * and uncomment the <div id="react-root"></div> mount point there.
 */
export default function PropertyListing() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ city: '', gender: '', minPrice: '', maxPrice: '' });
  const [shortlisted, setShortlisted] = useState({});

  useEffect(() => {
    fetchProperties();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  async function fetchProperties() {
    setLoading(true);
    setError(null);

    const params = new URLSearchParams();
    if (filters.city) params.append('city', filters.city);
    if (filters.gender) params.append('gender', filters.gender);
    if (filters.minPrice) params.append('min_price', filters.minPrice);
    if (filters.maxPrice) params.append('max_price', filters.maxPrice);

    try {
      const res = await fetch(`/api/properties.php?${params.toString()}`);
      const json = await res.json();

      if (!json.success) throw new Error(json.error || 'Failed to load properties');
      setProperties(json.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function toggleShortlist(propertyId) {
    try {
      const res = await fetch('/api/interest.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ property_id: propertyId }),
      });
      const json = await res.json();

      if (!json.success) {
        if (res.status === 401) {
          alert('Please log in to shortlist a property.');
          return;
        }
        throw new Error(json.error);
      }

      setShortlisted(prev => ({ ...prev, [propertyId]: json.interested }));
    } catch (err) {
      alert('Something went wrong while updating your shortlist.');
    }
  }

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
        <select onChange={e => handleFilterChange('city', e.target.value)} value={filters.city}>
          <option value="">All Cities</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Pune">Pune</option>
          <option value="Delhi">Delhi</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Chennai">Chennai</option>
        </select>

        <select onChange={e => handleFilterChange('gender', e.target.value)} value={filters.gender}>
          <option value="">Any Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Unisex">Unisex</option>
        </select>

        <input
          type="number"
          placeholder="Min ₹"
          value={filters.minPrice}
          onChange={e => handleFilterChange('minPrice', e.target.value)}
        />
        <input
          type="number"
          placeholder="Max ₹"
          value={filters.maxPrice}
          onChange={e => handleFilterChange('maxPrice', e.target.value)}
        />
      </div>

      {loading && <p>Loading properties…</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && properties.length === 0 && <p>No properties match your filters.</p>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '16px' }}>
        {properties.map(p => (
          <div key={p.id} style={{ border: '1px solid #ddd', borderRadius: '10px', overflow: 'hidden' }}>
            <img src={p.image_url} alt={p.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
            <div style={{ padding: '12px' }}>
              <h5 style={{ margin: '0 0 6px 0' }}>{p.name}</h5>
              <p style={{ margin: '0 0 4px 0', color: '#666' }}>{p.city} · {p.gender}</p>
              <p style={{ fontWeight: 'bold', color: '#0a4d57' }}>₹{Number(p.price).toLocaleString('en-IN')} / month</p>
              <button
                onClick={() => toggleShortlist(p.id)}
                style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: '6px',
                  border: '1px solid #0a4d57',
                  background: shortlisted[p.id] ? '#0a4d57' : '#fff',
                  color: shortlisted[p.id] ? '#fff' : '#0a4d57',
                  cursor: 'pointer',
                }}
              >
                {shortlisted[p.id] ? '✓ Shortlisted' : '☆ Shortlist'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
