// src/pages/ApartmentDetail.tsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apartmentsApi } from '../services/api';
import { ContactForm } from '../components/ContactForm';
import { ShareProject } from '../components/ShareProject';
import { EmailSubscription } from '../components/EmailSubscription';
import type { Apartment, Project } from '../types';

export const ApartmentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [apartment, setApartment] = useState<Apartment | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApartment = async () => {
      if (!id) return;
      
      try {
        const response = await apartmentsApi.getById(id);
        setApartment(response.data);
      } catch (error) {
        console.error('Error fetching apartment:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchApartment();
  }, [id]);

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

  if (loading) {
    return (
      <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h2>טוען פרטי דירה...</h2>
      </div>
    );
  }

  if (!apartment) {
    return (
      <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h2>דירה לא נמצאה</h2>
        <Link to="/search" style={{ color: '#3498db' }}>חזור לחיפוש דירות</Link>
      </div>
    );
  }

  const project = typeof apartment.projectId === 'object' ? apartment.projectId as Project : null;

  return (
    <div>
      {/* Header */}
      <section style={{
        backgroundColor: '#ecf0f1',
        padding: '2rem',
        borderBottom: `4px solid ${getStatusColor(apartment.status)}`
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <Link to="/search" style={{ color: '#3498db', textDecoration: 'none' }}>
              ← חזור לחיפוש
            </Link>
            {project && (
              <Link to={`/projects/${project._id}`} style={{ color: '#3498db', textDecoration: 'none' }}>
                / {project.name}
              </Link>
            )}
            <div style={{
              padding: '0.5rem 1rem',
              backgroundColor: getStatusColor(apartment.status),
              color: 'white',
              borderRadius: '20px',
              fontSize: '0.9rem',
              fontWeight: 'bold'
            }}>
              {apartment.status}
            </div>
          </div>
          
          <h1 style={{ fontSize: '2.5rem', color: '#2c3e50', marginBottom: '0.5rem' }}>
            דירת {apartment.rooms} חדרים
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#7f8c8d' }}>
            {project && `${project.name}, ${project.location}`}
          </p>
        </div>
      </section>

      <div style={{ padding: '3rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* Main Content Grid */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '2fr 1fr', 
            gap: '3rem',
            marginBottom: '3rem'
          }}>
            
            {/* Left Column - Details */}
            <div>
              {/* Price Section */}
              <div style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '12px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                marginBottom: '2rem',
                textAlign: 'center'
              }}>
                <div style={{ 
                  fontSize: '3rem', 
                  fontWeight: 'bold', 
                  color: '#e74c3c',
                  marginBottom: '0.5rem'
                }}>
                  {formatPrice(apartment.price)}
                </div>
                <div style={{ 
                  fontSize: '1.2rem', 
                  color: '#7f8c8d'
                }}>
                  {Math.round(apartment.price / apartment.area).toLocaleString()} ₪ למ"ר
                </div>
              </div>

              {/* Apartment Details */}
              <div style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '12px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                marginBottom: '2rem'
              }}>
                <h3 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>פרטי הדירה</h3>
                
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(2, 1fr)', 
                  gap: '1.5rem'
                }}>
                  <div>
                    <strong style={{ color: '#2c3e50' }}>מספר דירה:</strong>
                    <div style={{ fontSize: '1.2rem', color: '#3498db', fontWeight: 'bold' }}>
                      {apartment.apartmentNumber}
                    </div>
                  </div>
                  
                  <div>
                    <strong style={{ color: '#2c3e50' }}>מספר חדרים:</strong>
                    <div style={{ fontSize: '1.2rem', color: '#3498db', fontWeight: 'bold' }}>
                      {apartment.rooms}
                    </div>
                  </div>
                  
                  <div>
                    <strong style={{ color: '#2c3e50' }}>שטח הדירה:</strong>
                    <div style={{ fontSize: '1.2rem', color: '#3498db', fontWeight: 'bold' }}>
                      {apartment.area} מ"ר
                    </div>
                  </div>
                  
                  <div>
                    <strong style={{ color: '#2c3e50' }}>קומה:</strong>
                    <div style={{ fontSize: '1.2rem', color: '#3498db', fontWeight: 'bold' }}>
                      {apartment.floor}
                    </div>
                  </div>
                  
                  {apartment.balconyArea && (
                    <div>
                      <strong style={{ color: '#2c3e50' }}>שטח מרפסת:</strong>
                      <div style={{ fontSize: '1.2rem', color: '#3498db', fontWeight: 'bold' }}>
                        {apartment.balconyArea} מ"ר
                      </div>
                    </div>
                  )}
                  
                  {apartment.direction && (
                    <div>
                      <strong style={{ color: '#2c3e50' }}>כיווני אויר:</strong>
                      <div style={{ fontSize: '1.2rem', color: '#3498db', fontWeight: 'bold' }}>
                        {apartment.direction}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Architectural Plan */}
              {apartment.architecturalPlan && (
                <div style={{
                  backgroundColor: 'white',
                  padding: '2rem',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  marginBottom: '2rem'
                }}>
                  <h3 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>סרטוט אדריכלי</h3>
                  <img
                    src='/public/g.png'
                    alt="סרטוט אדריכלי"
                    style={{
                      width: '100%',
                      maxHeight: '400px',
                      objectFit: 'contain',
                      border: '1px solid #ddd',
                      borderRadius: '8px'
                    }}
                  />
                </div>
              )}

              {/* Project Info */}
              {project && (
                <div style={{
                  backgroundColor: 'white',
                  padding: '2rem',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}>
                  <h3 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>פרטי הפרויקט</h3>
                  
                  <div style={{ marginBottom: '1rem' }}>
                    <h4 style={{ color: '#3498db', fontSize: '1.4rem', marginBottom: '0.5rem' }}>
                      {project.name}
                    </h4>
                    <p style={{ color: '#7f8c8d', marginBottom: '1rem' }}>
                      {project.location}
                    </p>
                    {project.description && (
                      <p style={{ color: '#2c3e50', lineHeight: '1.6' }}>
                        {project.description}
                      </p>
                    )}
                  </div>

                  {project.constructionStart && project.constructionEnd && (
                    <div style={{
                      backgroundColor: '#ecf0f1',
                      padding: '1rem',
                      borderRadius: '6px',
                      marginBottom: '1rem'
                    }}>
                      <div style={{ fontSize: '0.9rem', color: '#2c3e50' }}>
                        <strong>תחילת בנייה:</strong> {new Date(project.constructionStart).toLocaleDateString('he-IL')}
                      </div>
                      <div style={{ fontSize: '0.9rem', color: '#2c3e50' }}>
                        <strong>סיום צפוי:</strong> {new Date(project.constructionEnd).toLocaleDateString('he-IL')}
                      </div>
                    </div>
                  )}

                  <Link
                    to={`/projects/${project._id}`}
                    style={{
                      display: 'inline-block',
                      padding: '0.75rem 1.5rem',
                      backgroundColor: '#3498db',
                      color: 'white',
                      textDecoration: 'none',
                      borderRadius: '6px',
                      fontWeight: 'bold'
                    }}
                  >
                    צפה בפרויקט המלא
                  </Link>
                </div>
              )}
            </div>

            {/* Right Column - Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* Contact Form */}
              <ContactForm apartmentId={apartment._id} projectId={project?._id} />

              {/* Email Subscription */}
              <EmailSubscription projectId={project?._id} />

              {/* Share Apartment */}
              <ShareProject 
                apartmentId={apartment._id}
                projectId={project?._id}
                apartmentInfo={`דירת ${apartment.rooms} חדרים`}
              />

              {/* Quick Actions */}
              <div style={{
                backgroundColor: 'white',
                padding: '1.5rem',
                borderRadius: '12px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}>
                <h4 style={{ marginBottom: '1rem', color: '#2c3e50' }}>פעולות מהירות</h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <button
                    onClick={() => window.print()}
                    style={{
                      padding: '0.75rem',
                      backgroundColor: '#17a2b8',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontWeight: 'bold'
                    }}
                  >
                    הדפס פרטי דירה
                  </button>
                  
                  <Link
                    to="/search"
                    style={{
                      display: 'block',
                      textAlign: 'center',
                      padding: '0.75rem',
                      backgroundColor: '#6c757d',
                      color: 'white',
                      textDecoration: 'none',
                      borderRadius: '6px',
                      fontWeight: 'bold'
                    }}
                  >
                    חפש דירות דומות
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};