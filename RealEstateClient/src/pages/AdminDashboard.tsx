// src/pages/AdminDashboard.tsx
import React, { useEffect, useState } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { adminApi } from '../services/api';
import type { AdminStats, Project, Inquiry } from '../types';

// Admin Dashboard Overview
const AdminOverview: React.FC = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await adminApi.getStats();
        setStats(response.data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <div>טוען נתונים...</div>;
  if (!stats) return <div>שגיאה בטעינת נתונים</div>;

  return (
    <div>
      <h2 style={{ marginBottom: '2rem', color: '#2c3e50' }}>סקירה כללית</h2>
      
      {/* Stats Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '1.5rem',
        marginBottom: '3rem'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          textAlign: 'center',
          border: '3px solid #3498db'
        }}>
          <div style={{ fontSize: '3rem', color: '#3498db', marginBottom: '0.5rem' }}>
            {stats.projects}
          </div>
          <div style={{ color: '#2c3e50', fontWeight: 'bold', fontSize: '1.1rem' }}>
            פרויקטים
          </div>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          textAlign: 'center',
          border: '3px solid #27ae60'
        }}>
          <div style={{ fontSize: '3rem', color: '#27ae60', marginBottom: '0.5rem' }}>
            {stats.apartments.available}
          </div>
          <div style={{ color: '#2c3e50', fontWeight: 'bold', fontSize: '1.1rem' }}>
            דירות זמינות
          </div>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          textAlign: 'center',
          border: '3px solid #e74c3c'
        }}>
          <div style={{ fontSize: '3rem', color: '#e74c3c', marginBottom: '0.5rem' }}>
            {stats.apartments.sold}
          </div>
          <div style={{ color: '#2c3e50', fontWeight: 'bold', fontSize: '1.1rem' }}>
            דירות שנמכרו
          </div>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          textAlign: 'center',
          border: '3px solid #f39c12'
        }}>
          <div style={{ fontSize: '3rem', color: '#f39c12', marginBottom: '0.5rem' }}>
            {stats.inquiries.open}
          </div>
          <div style={{ color: '#2c3e50', fontWeight: 'bold', fontSize: '1.1rem' }}>
            פניות פתוחות
          </div>
        </div>
      </div>

      {/* Progress Bars */}
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>סטטיסטיקות מכירות</h3>
        
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span>דירות שנמכרו</span>
            <span>{Math.round((stats.apartments.sold / stats.apartments.total) * 100)}%</span>
          </div>
          <div style={{
            width: '100%',
            height: '20px',
            backgroundColor: '#ecf0f1',
            borderRadius: '10px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${(stats.apartments.sold / stats.apartments.total) * 100}%`,
              height: '100%',
              backgroundColor: '#e74c3c',
              transition: 'width 0.3s'
            }} />
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span>דירות זמינות</span>
            <span>{Math.round((stats.apartments.available / stats.apartments.total) * 100)}%</span>
          </div>
          <div style={{
            width: '100%',
            height: '20px',
            backgroundColor: '#ecf0f1',
            borderRadius: '10px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${(stats.apartments.available / stats.apartments.total) * 100}%`,
              height: '100%',
              backgroundColor: '#27ae60',
              transition: 'width 0.3s'
            }} />
          </div>
        </div>
      </div>
    </div>
  );
};

// Projects Management Component
const AdminProjects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await adminApi.getProjects();
        setProjects(response.data);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) return <div>טוען פרויקטים...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ color: '#2c3e50' }}>ניהול פרויקטים</h2>
        <button style={{
          padding: '0.75rem 1.5rem',
          backgroundColor: '#27ae60',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}>
          פרויקט חדש
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {projects.map(project => (
          <div key={project._id} style={{
            backgroundColor: 'white',
            padding: '1.5rem',
            borderRadius: '12px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>{project.name}</h3>
                <p style={{ color: '#7f8c8d', marginBottom: '0.5rem' }}>{project.location}</p>
                <div style={{
                  display: 'inline-block',
                  padding: '0.25rem 0.75rem',
                  backgroundColor: project.status === 'הושלם' ? '#27ae60' : '#3498db',
                  color: 'white',
                  borderRadius: '15px',
                  fontSize: '0.8rem'
                }}>
                  {project.status}
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#3498db',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}>
                  עריכה
                </button>
                <button style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#e67e22',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}>
                  עדכון תמונות
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Inquiries Management Component
const AdminInquiries: React.FC = () => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        const response = await adminApi.getInquiries();
        setInquiries(response.data);
      } catch (error) {
        console.error('Error fetching inquiries:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInquiries();
  }, []);

  const updateInquiryStatus = async (id: string, status: string, response: string = '') => {
    try {
      await adminApi.updateInquiry(id, { status, adminResponse: response });
      // Refresh inquiries
      const updatedInquiries = await adminApi.getInquiries();
      setInquiries(updatedInquiries.data);
    } catch (error) {
      console.error('Error updating inquiry:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'פתוח': return '#e67e22';
      case 'בטיפול': return '#3498db';
      case 'סגור': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  if (loading) return <div>טוען פניות...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: '2rem', color: '#2c3e50' }}>ניהול פניות לקוחות</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {inquiries.map(inquiry => (
          <div key={inquiry._id} style={{
            backgroundColor: 'white',
            padding: '1.5rem',
            borderRadius: '12px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            borderLeft: `4px solid ${getStatusColor(inquiry.status)}`
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div>
                <h4 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>
                  {inquiry.customerName} - {inquiry.category}
                </h4>
                <p style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>
                  {inquiry.email} | {inquiry.phone}
                </p>
                <p style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>
                  נשלח ב: {new Date(inquiry.createdAt).toLocaleDateString('he-IL')}
                </p>
              </div>
              
              <select
                value={inquiry.status}
                onChange={(e) => updateInquiryStatus(inquiry._id, e.target.value)}
                style={{
                  padding: '0.5rem',
                  borderRadius: '4px',
                  border: '1px solid #ddd',
                  backgroundColor: getStatusColor(inquiry.status),
                  color: 'white',
                  fontWeight: 'bold'
                }}
              >
                <option value="פתוח">פתוח</option>
                <option value="בטיפול">בטיפול</option>
                <option value="סגור">סגור</option>
              </select>
            </div>
            
            {inquiry.description && (
              <p style={{ color: '#2c3e50', marginBottom: '1rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '6px' }}>
                {inquiry.description}
              </p>
            )}

            {inquiry.adminResponse && (
              <div style={{
                backgroundColor: '#e8f5e8',
                padding: '1rem',
                borderRadius: '6px',
                marginBottom: '1rem'
              }}>
                <strong>תגובה קיימת:</strong>
                <p style={{ margin: '0.5rem 0 0 0' }}>{inquiry.adminResponse}</p>
              </div>
            )}

            <textarea
              placeholder="הוסף תגובה..."
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '1rem',
                minHeight: '80px',
                resize: 'vertical'
              }}
              onBlur={(e) => {
                if (e.target.value.trim()) {
                  updateInquiryStatus(inquiry._id, 'בטיפול', e.target.value);
                }
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

// Main AdminDashboard Component
export const AdminDashboard: React.FC = () => {
  const [admin, setAdmin] = useState<any>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const adminData = localStorage.getItem('admin');
    if (!adminData) {
      navigate('/admin/login');
      return;
    }
    
    try {
      setAdmin(JSON.parse(adminData));
    } catch (error) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('admin');
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  if (!admin) {
    return <div>טוען...</div>;
  }

  return (
    <div style={{ padding: '2rem', backgroundColor: '#f8f9fa', minHeight: '80vh' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{
          backgroundColor: '#2c3e50',
          color: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          marginBottom: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '1.8rem' }}>פאנל ניהול</h1>
            <p style={{ margin: '0.25rem 0 0 0', opacity: 0.8 }}>
              שלום {admin.username} ({admin.role})
            </p>
          </div>
          <button
            onClick={handleLogout}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#e74c3c',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            התנתק
          </button>
        </div>

        {/* Navigation */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          marginBottom: '2rem',
          overflow: 'hidden',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            {[
              { path: '/admin/dashboard', label: 'לוח בקרה', icon: '📊' },
              { path: '/admin/projects', label: 'פרויקטים', icon: '🏢' },
              { path: '/admin/apartments', label: 'דירות', icon: '🏠' },
              { path: '/admin/inquiries', label: 'פניות', icon: '💬' },
              { path: '/admin/contacts', label: 'יצירת קשר', icon: '📧' },
              { path: '/admin/reports', label: 'דוחות', icon: '📈' }
            ].map(tab => (
              <Link
                key={tab.path}
                to={tab.path}
                style={{
                  flex: '1',
                  minWidth: '150px',
                  padding: '1rem',
                  textDecoration: 'none',
                  backgroundColor: isActive(tab.path) ? '#e74c3c' : 'transparent',
                  color: isActive(tab.path) ? 'white' : '#2c3e50',
                  fontWeight: isActive(tab.path) ? 'bold' : 'normal',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  justifyContent: 'center',
                  transition: 'all 0.2s',
                  borderBottom: '1px solid #ecf0f1'
                }}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Content */}
        <Routes>
          <Route path="dashboard" element={<AdminOverview />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="inquiries" element={<AdminInquiries />} />
          <Route path="/" element={<AdminOverview />} />
        </Routes>
      </div>
    </div>
  );
};