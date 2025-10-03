// src/components/ApartmentCard.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import type { Apartment } from '../types/index';

interface Props {
  apartment: Apartment;
}

export const ApartmentCard: React.FC<Props> = ({ apartment }) => {
  const project = typeof apartment.projectId === 'object' ? apartment.projectId : null;
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('he-IL', {
      style: 'currency',
      currency: 'ILS',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'זמינה': return '#27ae60';
      case 'נמכרה': return '#e74c3c';
      case 'שמורה': return '#f39c12';
      default: return '#95a5a6';
    }
  };

  return (
    <div style={{ 
      backgroundColor: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      transition: 'transform 0.2s, box-shadow 0.2s',
      border: `3px solid ${getStatusColor(apartment.status)}`
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 8px 15px rgba(0,0,0,0.15)';
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    }}>

      <div style={{ padding: '1.5rem' }}>
        {/* Status Badge */}
        <div style={{
          display: 'inline-block',
          padding: '0.25rem 0.75rem',
          backgroundColor: getStatusColor(apartment.status),
          color: 'white',
          borderRadius: '20px',
          fontSize: '0.8rem',
          fontWeight: 'bold',
          marginBottom: '1rem'
        }}>
          {apartment.status}
        </div>

        {/* Apartment Title */}
        <h3 style={{ 
          margin: '0 0 1rem 0', 
          color: '#2c3e50',
          fontSize: '1.4rem'
        }}>
          דירת {apartment.rooms} חדרים
        </h3>

        {/* Apartment Details */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '0.5rem',
            fontSize: '0.95rem'
          }}>
            <div style={{ color: '#2c3e50' }}>
              <strong>מספר דירה:</strong> {apartment.apartmentNumber}
            </div>
            <div style={{ color: '#2c3e50' }}>
              <strong>קומה:</strong> {apartment.floor}
            </div>
            <div style={{ color: '#2c3e50' }}>
              <strong>שטח:</strong> {apartment.area} מ"ר
            </div>
            {apartment.balconyArea && (
              <div style={{ color: '#2c3e50' }}>
                <strong>מרפסת:</strong> {apartment.balconyArea} מ"ר
              </div>
            )}
          </div>

          {apartment.direction && (
            <div style={{ 
              marginTop: '0.75rem',
              color: '#2c3e50',
              fontSize: '0.95rem'
            }}>
              <strong>כיווני אויר:</strong> {apartment.direction}
            </div>
          )}
        </div>

        {/* Price */}
        <div style={{
          backgroundColor: '#ecf0f1',
          padding: '1rem',
          borderRadius: '8px',
          marginBottom: '1rem',
          textAlign: 'center'
        }}>
          <div style={{ 
            fontSize: '1.8rem', 
            fontWeight: 'bold', 
            color: '#013a60ff',
            marginBottom: '0.25rem'
          }}>
            {formatPrice(apartment.price)}
          </div>
          <div style={{ 
            fontSize: '0.9rem', 
            color: '#7f8c8d'
          }}>
            {Math.round(apartment.price / apartment.area).toLocaleString()} ₪ למ"ר
          </div>
        </div>

        {/* Project Info */}
        {project && (
          <div style={{
            backgroundColor: '#3498db',
            color: 'white',
            padding: '0.75rem',
            borderRadius: '6px',
            marginBottom: '1rem',
            fontSize: '0.9rem'
          }}>
            <div style={{ fontWeight: 'bold' }}>{project.name}</div>
            <div style={{ opacity: 0.9 }}>📍 {project.location}</div>
          </div>
        )}

        {/* Action Button */}
        <Link 
          to={`/apartments/${apartment._id}`}
          style={{
            display: 'block',
            textAlign: 'center',
            padding: '1rem',
            backgroundColor: '#013a60ff',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            transition: 'backgroundColor 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2a8cceff'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#013a60ff'}
        >
          פרטים מלאים וצור קשר
        </Link>
      </div>
    </div>
  );
};