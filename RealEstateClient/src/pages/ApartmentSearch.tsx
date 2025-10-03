// src/pages/ApartmentSearch.tsx
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apartmentsApi, projectsApi } from '../services/api';
import { ApartmentCard } from '../components/ApartmentCard';
import type{ Apartment, Project, SearchFilters } from '../types';

export const ApartmentSearch: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    rooms: searchParams.get('rooms') ? parseInt(searchParams.get('rooms')!) : undefined,
    minPrice: searchParams.get('minPrice') ? parseInt(searchParams.get('minPrice')!) : undefined,
    maxPrice: searchParams.get('maxPrice') ? parseInt(searchParams.get('maxPrice')!) : undefined,
    projectId: searchParams.get('projectId') || undefined,
    floor: searchParams.get('floor') ? parseInt(searchParams.get('floor')!) : undefined,
    direction: searchParams.get('direction') || undefined,
    minArea: searchParams.get('minArea') ? parseInt(searchParams.get('minArea')!) : undefined,
    maxArea: searchParams.get('maxArea') ? parseInt(searchParams.get('maxArea')!) : undefined,
  });

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await projectsApi.getAll();
        setProjects(response.data);
      } catch (error) {
        console.error('Error fetching projects:', error);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    searchApartments();
  }, []);

  const searchApartments = async () => {
    setLoading(true);
    try {
      const response = await apartmentsApi.search(filters);
      setApartments(response.data);
      
      // Update URL with current filters
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '') {
          params.set(key, value.toString());
        }
      });
      setSearchParams(params);
    } catch (error) {
      console.error('Error searching apartments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value || undefined
    }));
  };

  const clearFilters = () => {
    setFilters({});
    setSearchParams({});
    searchApartments();
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Page Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            color: '#2c3e50', 
            marginBottom: '1rem' 
          }}>
            חיפוש דירות
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            color: '#7f8c8d',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            מצאו את הדירה המושלמת עבורכם עם הכלי המתקדם שלנו
          </p>
        </div>

        {/* Search Filters */}
        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          marginBottom: '3rem'
        }}>
          <h3 style={{ 
            marginBottom: '2rem', 
            color: '#2c3e50',
            textAlign: 'center'
          }}>
            קריטריוני חיפוש
          </h3>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '1.5rem',
            marginBottom: '2rem'
          }}>
            
            {/* Rooms */}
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
                value={filters.rooms || ''}
                onChange={(e) => handleFilterChange('rooms', e.target.value ? parseInt(e.target.value) : undefined)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #bdc3c7',
                  borderRadius: '6px',
                  fontSize: '1rem'
                }}
              >
                <option value="">הכל</option>
                <option value="1">1 חדר</option>
                <option value="2">2 חדרים</option>
                <option value="3">3 חדרים</option>
                <option value="4">4 חדרים</option>
                <option value="5">5 חדרים</option>
                <option value="6">6+ חדרים</option>
              </select>
            </div>

            {/* Min Price */}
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
                value={filters.minPrice || ''}
                onChange={(e) => handleFilterChange('minPrice', e.target.value ? parseInt(e.target.value) : undefined)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #bdc3c7',
                  borderRadius: '6px',
                  fontSize: '1rem'
                }}
              />
            </div>

            {/* Max Price */}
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
                value={filters.maxPrice || ''}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value ? parseInt(e.target.value) : undefined)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #bdc3c7',
                  borderRadius: '6px',
                  fontSize: '1rem'
                }}
              />
            </div>

            {/* Project */}
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.5rem', 
                fontWeight: 'bold',
                color: '#2c3e50'
              }}>
                פרויקט
              </label>
              <select
                value={filters.projectId || ''}
                onChange={(e) => handleFilterChange('projectId', e.target.value || undefined)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #bdc3c7',
                  borderRadius: '6px',
                  fontSize: '1rem'
                }}
              >
                <option value="">כל הפרויקטים</option>
                {projects.map(project => (
                  <option key={project._id} value={project._id}>
                    {project.name} - {project.location}
                  </option>
                ))}
              </select>
            </div>

            {/* Floor */}
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.5rem', 
                fontWeight: 'bold',
                color: '#2c3e50'
              }}>
                קומה
              </label>
              <input
                type="number"
                placeholder="קומה"
                value={filters.floor || ''}
                onChange={(e) => handleFilterChange('floor', e.target.value ? parseInt(e.target.value) : undefined)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #bdc3c7',
                  borderRadius: '6px',
                  fontSize: '1rem'
                }}
              />
            </div>

            {/* Direction */}
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.5rem', 
                fontWeight: 'bold',
                color: '#2c3e50'
              }}>
                כיווני אויר
              </label>
              <select
                value={filters.direction || ''}
                onChange={(e) => handleFilterChange('direction', e.target.value || undefined)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #bdc3c7',
                  borderRadius: '6px',
                  fontSize: '1rem'
                }}
              >
                <option value="">הכל</option>
                <option value="צפון">צפון</option>
                <option value="דרום">דרום</option>
                <option value="מזרח">מזרח</option>
                <option value="מערב">מערב</option>
                <option value="צפון מזרח">צפון מזרח</option>
                <option value="צפון מערב">צפון מערב</option>
                <option value="דרום מזרח">דרום מזרח</option>
                <option value="דרום מערב">דרום מערב</option>
              </select>
            </div>

            {/* Min Area */}
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.5rem', 
                fontWeight: 'bold',
                color: '#2c3e50'
              }}>
                שטח מינימלי (מ"ר)
              </label>
              <input
                type="number"
                placeholder="שטח מ-"
                value={filters.minArea || ''}
                onChange={(e) => handleFilterChange('minArea', e.target.value ? parseInt(e.target.value) : undefined)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #bdc3c7',
                  borderRadius: '6px',
                  fontSize: '1rem'
                }}
              />
            </div>

            {/* Max Area */}
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.5rem', 
                fontWeight: 'bold',
                color: '#2c3e50'
              }}>
                שטח מקסימלי (מ"ר)
              </label>
              <input
                type="number"
                placeholder="שטח עד"
                value={filters.maxArea || ''}
                onChange={(e) => handleFilterChange('maxArea', e.target.value ? parseInt(e.target.value) : undefined)}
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

          {/* Action Buttons */}
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={searchApartments}
              disabled={loading}
              style={{
                padding: '1rem 2rem',
                backgroundColor: loading ? '#bdc3c7' : '#3498db',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'backgroundColor 0.2s'
              }}
            >
              {loading ? 'מחפש...' : 'חפש דירות'}
            </button>
            
            <button
              onClick={clearFilters}
              style={{
                padding: '1rem 2rem',
                backgroundColor: '#013a60ff',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'backgroundColor 0.2s'
              }}
            >
              נקה סינון
            </button>
          </div>
        </div>

        {/* Results */}
        <div>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>⏳</div>
              <h3>מחפש דירות...</h3>
            </div>
          ) : apartments.length > 0 ? (
            <>
              <div style={{ 
                textAlign: 'center', 
                marginBottom: '2rem',
                color: '#7f8c8d'
              }}>
                <p style={{ fontSize: '1.2rem' }}>
                  נמצאו {apartments.length} דירות זמינות
                </p>
              </div>
              
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
                gap: '2rem'
              }}>
                {apartments.map(apartment => (
                  <ApartmentCard key={apartment._id} apartment={apartment} />
                ))}
              </div>
            </>
          ) : (
            <div style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              backgroundColor: '#f8f9fa',
              borderRadius: '12px'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🏠</div>
              <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>
                לא נמצאו דירות
              </h3>
              <p style={{ color: '#7f8c8d', fontSize: '1.1rem', marginBottom: '1rem' }}>
                נסה לשנות את קריטריוני החיפוש או לבדוק שוב מאוחר יותר
              </p>
              <button
                onClick={clearFilters}
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: '#3498db',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '1rem',
                  cursor: 'pointer'
                }}
              >
                נקה את כל הפילטרים
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};