import React, { useState } from 'react';

interface Props {
  onSearch: (filters: any) => void;
}

export const QuickSearch: React.FC<Props> = ({ onSearch }) => {
  const [filters, setFilters] = useState({
    rooms: '',
    minPrice: '',
    maxPrice: '',
    location: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const searchFilters: any = {};
    
    if (filters.rooms) searchFilters.rooms = parseInt(filters.rooms);
    if (filters.minPrice) searchFilters.minPrice = parseInt(filters.minPrice);
    if (filters.maxPrice) searchFilters.maxPrice = parseInt(filters.maxPrice);
    
    onSearch(searchFilters);
  };

  return (
    <form onSubmit={handleSubmit} style={{
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '1rem',
        marginBottom: '1.5rem'
      }}>
        <div>
          <label style={{ 
            display: 'block', 
            marginBottom: '0.5rem', 
            fontWeight: 'bold',
            color: '#2c3e50'
          }}>
            מספר חדרים
          </label>
          <select
            value={filters.rooms}
            onChange={(e) => setFilters({...filters, rooms: e.target.value})}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '2px solid #bdc3c7',
              borderRadius: '6px',
              fontSize: '1rem'
            }}
          >
            <option value="">הכל</option>
            <option value="2">2 חדרים</option>
            <option value="3">3 חדרים</option>
            <option value="4">4 חדרים</option>
            <option value="5">5 חדרים</option>
            <option value="6">6+ חדרים</option>
          </select>
        </div>

        <div>
          <label style={{ 
            display: 'block', 
            marginBottom: '0.5rem', 
            fontWeight: 'bold',
            color: '#2c3e50'
          }}>
            מחיר מינימלי
          </label>
          <input
            type="number"
            placeholder="מחיר מ-"
            value={filters.minPrice}
            onChange={(e) => setFilters({...filters, minPrice: e.target.value})}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '2px solid #bdc3c7',
              borderRadius: '6px',
              fontSize: '1rem'
            }}
          />
        </div>

        <div>
          <label style={{ 
            display: 'block', 
            marginBottom: '0.5rem', 
            fontWeight: 'bold',
            color: '#2c3e50'
          }}>
            מחיר מקסימלי
          </label>
          <input
            type="number"
            placeholder="מחיר עד"
            value={filters.maxPrice}
            onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '2px solid #bdc3c7',
              borderRadius: '6px',
              fontSize: '1rem'
            }}
          />
        </div>
      </div>

      <button
        type="submit"
        style={{
          width: '100%',
          padding: '1rem',
          backgroundColor: '#013a60ff',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          fontSize: '1.1rem',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'backgroundColor 0.2s'
        }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#4084b1ff'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#013a60ff'}
      >
        🔍 חיפוש דירות
      </button>
    </form>
  );
};