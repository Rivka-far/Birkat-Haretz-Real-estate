// src/pages/ProjectDetail.tsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectsApi } from '../services/api';
import { ApartmentCard } from '../components/ApartmentCard';
import { ContactForm } from '../components/ContactForm';
import { ShareProject } from '../components/ShareProject';
import type { Project, Apartment } from '../types';

export const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'apartments' | 'progress' | 'contact'>('overview');

  useEffect(() => {
    const fetchProject = async () => {
      if (!id) return;
      
      try {
        const response = await projectsApi.getById(id);
        setProject(response.data.project);
        setApartments(response.data.apartments);
      } catch (error) {
        console.error('Error fetching project:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'תכנון': return '#f39c12';
      case 'בנייה': return '#3498db';
      case 'הושלם': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  const availableApartments = apartments.filter(apt => apt.status === 'זמינה');
  const soldApartments = apartments.filter(apt => apt.status === 'נמכרה');

  if (loading) {
    return (
      <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h2>טוען פרטי פרויקט...</h2>
      </div>
    );
  }

  if (!project) {
    return (
      <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h2>פרויקט לא נמצא</h2>
        <Link to="/projects" style={{ color: '#3498db' }}>חזור לדף הפרויקטים</Link>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        backgroundColor: '#2c3e50',
        color: 'white',
        padding: '3rem 2rem',
        backgroundImage: project.images[0] ? `linear-gradient(rgba(44,62,80,0.8), rgba(44,62,80,0.8)), url(${project.images[0]})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <Link to="/projects" style={{ color: 'white', textDecoration: 'none' }}>
              ← חזור לפרויקטים
            </Link>
            <div style={{
              padding: '0.5rem 1rem',
              backgroundColor: getStatusColor(project.status),
              borderRadius: '20px',
              fontSize: '0.9rem',
              fontWeight: 'bold'
            }}>
              {project.status}
            </div>
          </div>
          
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 'bold' }}>
            {project.name}
          </h1>
          <p style={{ fontSize: '1.4rem', marginBottom: '1rem', opacity: 0.9 }}>
            {project.location}
          </p>
          <p style={{ fontSize: '1.2rem', opacity: 0.8, }}>
            {project.description}
          </p>
        </div>
      </section>

      {/* Navigation Tabs */}
      <div style={{ backgroundColor: 'white', borderBottom: '1px solid #ddd' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          <div style={{ display: 'flex', gap: '2rem' }}>
            {[
              { key: 'overview', label: 'סקירה כללית' },
              { key: 'apartments', label: `דירות (${availableApartments.length})` },
              { key: 'progress', label: 'התקדמות בנייה' },
              { key: 'contact', label: 'יצירת קשר' }
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                style={{
                  padding: '1rem',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: activeTab === tab.key ? '#3498db' : '#7f8c8d',
                  borderBottom: activeTab === tab.key ? '3px solid #3498db' : '3px solid transparent',
                  fontWeight: activeTab === tab.key ? 'bold' : 'normal',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '3rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div>
              <h2 style={{ marginBottom: '2rem', color: '#2c3e50' }}>פרטי הפרויקט</h2>
              
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                gap: '2rem',
                marginBottom: '3rem'
              }}>
                {/* Project Info */}
                <div style={{
                  backgroundColor: 'white',
                  padding: '2rem',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}>
                  <h3 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>מידע כללי</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <strong>מיקום:</strong> {project.location}
                    </div>
                    <div>
                      <strong>סטטוס:</strong> {project.status}
                    </div>
                    {project.constructionStart && (
                      <div>
                        <strong>תחילת בנייה:</strong> {new Date(project.constructionStart).toLocaleDateString('he-IL')}
                      </div>
                    )}
                    {project.constructionEnd && (
                      <div>
                        <strong>סיום צפוי:</strong> {new Date(project.constructionEnd).toLocaleDateString('he-IL')}
                      </div>
                    )}
                  </div>
                </div>

                {/* Statistics */}
                <div style={{
                  backgroundColor: 'white',
                  padding: '2rem',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}>
                  <h3 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>סטטיסטיקות</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <strong>סך דירות:</strong> {apartments.length}
                    </div>
                    <div style={{ color: '#27ae60' }}>
                      <strong>דירות זמינות:</strong> {availableApartments.length}
                    </div>
                    <div style={{ color: '#e74c3c' }}>
                      <strong>דירות שנמכרו:</strong> {soldApartments.length}
                    </div>
                    <div>
                      <strong>אחוז מכירות:</strong> {apartments.length > 0 ? Math.round((soldApartments.length / apartments.length) * 100) : 0}%
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Gallery */}
              {project.images.length > 0 && (
                <div>
                  <h3 style={{ marginBottom: '2rem', color: '#2c3e50' }}>גלריית תמונות</h3>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                    gap: '1rem'
                  }}>
                    {project.images.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`${project.name} - תמונה ${index + 1}`}
                        style={{
                          width: '100%',
                          height: '250px',
                          objectFit: 'cover',
                          borderRadius: '8px',
                          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Apartments Tab */}
          {activeTab === 'apartments' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ color: '#2c3e50' }}>דירות זמינות</h2>
                <Link 
                  to={`/search?projectId=${project._id}`}
                  style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: '#3498db',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '6px',
                    fontWeight: 'bold'
                  }}
                >
                  חיפוש מתקדם
                </Link>
              </div>

              {availableApartments.length > 0 ? (
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
                  gap: '2rem'
                }}>
                  {availableApartments.map(apartment => (
                    <ApartmentCard key={apartment._id} apartment={apartment} />
                  ))}
                </div>
              ) : (
                <div style={{
                  textAlign: 'center',
                  padding: '4rem 2rem',
                  backgroundColor: '#f8f9fa',
                  borderRadius: '12px'
                }}>
                  <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🏠</div>
                  <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>
                    אין דירות זמינות כרגע
                  </h3>
                  <p style={{ color: '#7f8c8d' }}>
                    כל הדירות בפרויקט זה נמכרו או שמורות
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Construction Progress Tab */}
          {activeTab === 'progress' && (
            <div>
              <h2 style={{ marginBottom: '2rem', color: '#2c3e50' }}>התקדמות הבנייה</h2>
              
              {project.constructionPhotos && project.constructionPhotos.length > 0 ? (
                <div>
                  <p style={{ marginBottom: '2rem', color: '#7f8c8d', fontSize: '1.1rem' }}>
                    תמונות עדכניות מהתקדמות הבנייה בפרויקט
                  </p>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                    gap: '1.5rem'
                  }}>
                    {project.constructionPhotos.map((photo, index) => (
                      <div key={index} style={{
                        backgroundColor: 'white',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                      }}>
                        <img
                          src={photo}
                          alt={`התקדמות בנייה ${index + 1}`}
                          style={{
                            width: '100%',
                            height: '250px',
                            objectFit: 'cover'
                          }}
                        />
                        <div style={{ padding: '1rem' }}>
                          <p style={{ color: '#7f8c8d', margin: 0 }}>
                            עדכון מתאריך: {new Date().toLocaleDateString('he-IL')}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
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
                    אין תמונות התקדמות זמינות
                  </h3>
                  <p style={{ color: '#7f8c8d' }}>
                    תמונות התקדמות הבנייה יתווספו בקרוב
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Contact Tab */}
          {activeTab === 'contact' && (
            <div>
              <h2 style={{ marginBottom: '2rem', color: '#2c3e50' }}>יצירת קשר ושיתוף</h2>
              
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
                gap: '3rem'
              }}>
                {/* Contact Form */}
                <div>
                  <ContactForm projectId={project._id} />
                </div>

                {/* Share Project */}
                <div>
                  <ShareProject projectId={project._id} projectName={project.name} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};