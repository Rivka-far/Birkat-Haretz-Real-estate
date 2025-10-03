// src/pages/Projects.tsx
import React, { useEffect, useState } from 'react';
import { projectsApi } from '../services/api';
import { ProjectCard } from '../components/ProjectCard';
import type { Project } from '../types';

export const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    location: ''
  });

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await projectsApi.getAll();
        setProjects(response.data);
        setFilteredProjects(response.data);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    let filtered = projects;

    if (filters.status) {
      filtered = filtered.filter(project => project.status === filters.status);
    }

    if (filters.location) {
      filtered = filtered.filter(project => 
        project.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    setFilteredProjects(filtered);
  }, [filters, projects]);

  const getUniqueLocations = () => {
    const locations = projects.map(p => p.location);
    return [...new Set(locations)];
  };

  if (loading) {
    return (
      <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h2>טוען פרויקטים...</h2>
      </div>
    );
  }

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
            הפרויקטים שלנו
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            color: '#7f8c8d',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            גלו את מגוון הפרויקטים שלנו ברחבי הארץ - מדירות יוקרה ועד בתי משפחה
          </p>
        </div>

        {/* Filters */}
        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          marginBottom: '3rem'
        }}>
          <h3 style={{ 
            marginBottom: '1.5rem', 
            color: '#2c3e50',
            textAlign: 'center'
          }}>
            סינון פרויקטים
          </h3>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '1.5rem'
          }}>
            
            {/* Status Filter */}
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.5rem', 
                fontWeight: 'bold',
                color: '#2c3e50'
              }}>
                סטטוס פרויקט
              </label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #bdc3c7',
                  borderRadius: '6px',
                  fontSize: '1rem'
                }}
              >
                <option value="">כל הסטטוסים</option>
                <option value="תכנון">תכנון</option>
                <option value="בנייה">בנייה</option>
                <option value="הושלם">הושלם</option>
              </select>
            </div>

            {/* Location Filter */}
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.5rem', 
                fontWeight: 'bold',
                color: '#2c3e50'
              }}>
                מיקום
              </label>
              <select
                value={filters.location}
                onChange={(e) => setFilters({...filters, location: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #bdc3c7',
                  borderRadius: '6px',
                  fontSize: '1rem'
                }}
              >
                <option value="">כל המיקומים</option>
                {getUniqueLocations().map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>

            {/* Clear Filters */}
            <div style={{ display: 'flex', alignItems: 'end' }}>
              <button
                onClick={() => setFilters({ status: '', location: '' })}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  backgroundColor: '#013a60ff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'backgroundColor 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2a8cceff'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#013a60ff'}
              >
                נקה סינון
              </button>
            </div>
          </div>
        </div>

        {/* Projects Count */}
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '2rem',
          color: '#7f8c8d'
        }}>
          <p style={{ fontSize: '1.1rem' }}>
            {filteredProjects.length === projects.length 
              ? `מציג ${projects.length} פרויקטים`
              : `מציג ${filteredProjects.length} מתוך ${projects.length} פרויקטים`
            }
          </p>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
            gap: '2rem'
          }}>
            {filteredProjects.map(project => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            backgroundColor: '#f8f9fa',
            borderRadius: '12px'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🏗️</div>
            <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>
              לא נמצאו פרויקטים
            </h3>
            <p style={{ color: '#7f8c8d', fontSize: '1.1rem' }}>
              נסה לשנות את הסינון או לחזור מאוחר יותר
            </p>
            <button
              onClick={() => setFilters({ status: '', location: '' })}
              style={{
                marginTop: '1rem',
                padding: '0.75rem 1.5rem',
                backgroundColor: '#3498db',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '1rem',
                cursor: 'pointer'
              }}
            >
              הצג את כל הפרויקטים
            </button>
          </div>
        )}
      </div>
    </div>
  );
};