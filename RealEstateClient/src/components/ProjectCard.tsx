import React from 'react';
import { Link } from 'react-router-dom';
import  type { Project } from '../types';

interface Props {
  project: Project;
}

export const ProjectCard: React.FC<Props> = ({ project }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'תכנון': return '#f39c12';
      case 'בנייה': return '#3498db';
      case 'הושלם': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  return (
    <div style={{ 
      backgroundColor: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      transition: 'transform 0.2s, box-shadow 0.2s'
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 8px 15px rgba(0,0,0,0.15)';
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    }}>
      
      {/* Project Image */}
      {project.images.length > 0 && (
        <img 
          src={project.images[0]} 
          alt={project.name}
          style={{ 
            width: '100%', 
            height: '200px', 
            objectFit: 'cover'
          }}
        />
      )}
      
      <div style={{ padding: '1.5rem' }}>
        {/* Status Badge */}
        <div style={{
          display: 'inline-block',
          padding: '0.25rem 0.75rem',
          backgroundColor: getStatusColor(project.status),
          color: 'white',
          borderRadius: '20px',
          fontSize: '0.8rem',
          fontWeight: 'bold',
          marginBottom: '1rem'
        }}>
          {project.status}
        </div>

        <h3 style={{ 
          margin: '0 0 0.5rem 0', 
          color: '#2c3e50',
          fontSize: '1.4rem'
        }}>
          {project.name}
        </h3>
        
        <p style={{ 
          color: '#3498db', 
          margin: '0 0 1rem 0',
          fontWeight: 'bold'
        }}>
          📍 {project.location}
        </p>
        
        {project.description && (
          <p style={{ 
            color: '#7f8c8d', 
            margin: '0 0 1.5rem 0',
            lineHeight: '1.5'
          }}>
            {project.description
            }
          </p>
        )}

        {/* Construction Timeline */}
        {project.constructionStart && project.constructionEnd && (
          <div style={{ 
            backgroundColor: '#ecf0f1', 
            padding: '0.75rem', 
            borderRadius: '6px',
            marginBottom: '1rem',
            fontSize: '0.9rem'
          }}>
            <div style={{ color: '#2c3e50' }}>
              <strong>תחילת בנייה:</strong> {new Date(project.constructionStart).toLocaleDateString('he-IL')}
            </div>
            <div style={{ color: '#2c3e50' }}>
              <strong>סיום צפוי:</strong> {new Date(project.constructionEnd).toLocaleDateString('he-IL')}
            </div>
          </div>
        )}
        
        <Link 
          to={`/projects/${project._id}`}
          style={{
            display: 'block',
            textAlign: 'center',
            padding: '0.75rem 1rem',
            backgroundColor: '#3498db',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            transition: 'backgroundColor 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2980b9'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#3498db'}
        >
          צפה בפרטים ובדירות
        </Link>
      </div>
    </div>
  );
};