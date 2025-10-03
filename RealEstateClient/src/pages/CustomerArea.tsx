// src/pages/CustomerArea.tsx
import React, { useEffect, useState } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { customerApi } from '../services/api';
import type { Customer, Inquiry, PaymentReport, Project } from '../types';

// Customer Dashboard Components
const CustomerDashboard: React.FC<{customer: Customer}> = ({ customer }) => {
  const [stats, setStats] = useState({
    inquiries: 0,
    paymentReports: 0,
    projects: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [inquiries, payments, projects] = await Promise.all([
          customerApi.getInquiries(customer.email),
          customerApi.getPaymentReports(customer.email),
          customerApi.getProjects(customer.email)
        ]);
        
        setStats({
          inquiries: inquiries.data.length,
          paymentReports: payments.data.length,
          projects: projects.data.length
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    fetchStats();
  }, [customer.email]);

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>
          שלום {customer.name || 'לקוח יקר'}!
        </h1>
        <p style={{ color: '#7f8c8d' }}>
          ברוך הבא לאזור הלקוחות שלך
        </p>
      </div>

      {/* Quick Stats */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '1.5rem',
        marginBottom: '3rem'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', color: '#3498db', marginBottom: '0.5rem' }}>
            {stats.projects}
          </div>
          <div style={{ color: '#2c3e50', fontWeight: 'bold' }}>פרויקטים שלי</div>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', color: '#e67e22', marginBottom: '0.5rem' }}>
            {stats.inquiries}
          </div>
          <div style={{ color: '#2c3e50', fontWeight: 'bold' }}>פניות</div>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', color: '#27ae60', marginBottom: '0.5rem' }}>
            {stats.paymentReports}
          </div>
          <div style={{ color: '#2c3e50', fontWeight: 'bold' }}>דוחות תשלומים</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>פעולות מהירות</h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '1rem'
        }}>
          <Link
            to="/customer/projects"
            style={{
              display: 'block',
              padding: '1rem',
              backgroundColor: '#3498db',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              textAlign: 'center',
              fontWeight: 'bold',
              transition: 'backgroundColor 0.2s'
            }}
          >
            צפה בפרויקטים שלי
          </Link>
          
          <Link
            to="/customer/payments"
            style={{
              display: 'block',
              padding: '1rem',
              backgroundColor: '#27ae60',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              textAlign: 'center',
              fontWeight: 'bold',
              transition: 'backgroundColor 0.2s'
            }}
          >
            דוחות תשלומים
          </Link>
          
          <Link
            to="/customer/inquiries"
            style={{
              display: 'block',
              padding: '1rem',
              backgroundColor: '#e67e22',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              textAlign: 'center',
              fontWeight: 'bold',
              transition: 'backgroundColor 0.2s'
            }}
          >
            הפניות שלי
          </Link>
        </div>
      </div>
    </div>
  );
};

// Customer Projects Component
const CustomerProjects: React.FC<{customer: Customer}> = ({ customer }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await customerApi.getProjects(customer.email);
        setProjects(response.data);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [customer.email]);

  if (loading) return <div>טוען פרויקטים...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: '2rem', color: '#2c3e50' }}>הפרויקטים שלי</h2>
      
      {projects.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {projects.map(project => (
            <div key={project._id} style={{
              backgroundColor: 'white',
              padding: '2rem',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                <div>
                  <h3 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>{project.name}</h3>
                  <p style={{ color: '#7f8c8d' }}>{project.location}</p>
                </div>
                <div style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: project.status === 'הושלם' ? '#27ae60' : '#3498db',
                  color: 'white',
                  borderRadius: '20px',
                  fontSize: '0.9rem'
                }}>
                  {project.status}
                </div>
              </div>
              
              {project.description && (
                <p style={{ color: '#2c3e50', marginBottom: '1rem' }}>{project.description}</p>
              )}

              {/* Construction Photos */}
              {project.constructionPhotos && project.constructionPhotos.length > 0 && (
                <div style={{ marginBottom: '1rem' }}>
                  <h4 style={{ color: '#2c3e50', marginBottom: '1rem' }}>תמונות התקדמות</h4>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                    gap: '1rem'
                  }}>
                    {project.constructionPhotos.slice(0, 3).map((photo, index) => (
                      <img
                        key={index}
                        src={photo}
                        alt={`התקדמות ${index + 1}`}
                        style={{
                          width: '100%',
                          height: '150px',
                          objectFit: 'cover',
                          borderRadius: '8px'
                        }}
                      />
                    ))}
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
                צפה בפרטים המלאים
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          backgroundColor: 'white',
          borderRadius: '12px'
        }}>
          <h3>אין פרויקטים רשומים עדיין</h3>
          <p style={{ color: '#7f8c8d' }}>לאחר רכישת דירה, הפרויקטים שלך יופיעו כאן</p>
        </div>
      )}
    </div>
  );
};

// Customer Inquiries Component  
const CustomerInquiries: React.FC<{customer: Customer}> = ({ customer }) => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        const response = await customerApi.getInquiries(customer.email);
        setInquiries(response.data);
      } catch (error) {
        console.error('Error fetching inquiries:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInquiries();
  }, [customer.email]);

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
      <h2 style={{ marginBottom: '2rem', color: '#2c3e50' }}>הפניות שלי</h2>
      
      {inquiries.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {inquiries.map(inquiry => (
            <div key={inquiry._id} style={{
              backgroundColor: 'white',
              padding: '1.5rem',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              borderLeft: `4px solid ${getStatusColor(inquiry.status)}`
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                <div>
                  <h4 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>
                    {inquiry.category}
                  </h4>
                  <p style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>
                    נשלח ב: {new Date(inquiry.createdAt).toLocaleDateString('he-IL')}
                  </p>
                </div>
                <div style={{
                  padding: '0.25rem 0.75rem',
                  backgroundColor: getStatusColor(inquiry.status),
                  color: 'white',
                  borderRadius: '15px',
                  fontSize: '0.8rem',
                  fontWeight: 'bold'
                }}>
                  {inquiry.status}
                </div>
              </div>
              
              {inquiry.description && (
                <p style={{ color: '#2c3e50', marginBottom: '1rem' }}>
                  {inquiry.description}
                </p>
              )}

              {inquiry.adminResponse && (
                <div style={{
                  backgroundColor: '#e8f5e8',
                  padding: '1rem',
                  borderRadius: '6px',
                  borderLeft: '3px solid #27ae60'
                }}>
                  <strong style={{ color: '#27ae60' }}>תגובת הצוות:</strong>
                  <p style={{ color: '#2c3e50', margin: '0.5rem 0 0 0' }}>
                    {inquiry.adminResponse}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          backgroundColor: 'white',
          borderRadius: '12px'
        }}>
          <h3>אין פניות עדיין</h3>
          <p style={{ color: '#7f8c8d' }}>כשתפתח פנייה, היא תופיע כאן</p>
        </div>
      )}
    </div>
  );
};

// Customer Payments Component
const CustomerPayments: React.FC<{customer: Customer}> = ({ customer }) => {
  const [payments, setPayments] = useState<PaymentReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const response = await customerApi.getPaymentReports(customer.email);
        setPayments(response.data);
      } catch (error) {
        console.error('Error fetching payments:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, [customer.email]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('he-IL', {
      style: 'currency',
      currency: 'ILS',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  if (loading) return <div>טוען דוחות תשלומים...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: '2rem', color: '#2c3e50' }}>דוחות תשלומים</h2>
      
      {payments.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {payments.map(payment => (
            <div key={payment._id} style={{
              backgroundColor: 'white',
              padding: '2rem',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>
                חוזה מס׳ {payment.contractNumber}
              </h3>
              
              {/* Payment Summary */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                gap: '1rem',
                marginBottom: '2rem'
              }}>
                <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2c3e50' }}>
                    {formatPrice(payment.totalAmount)}
                  </div>
                  <div style={{ color: '#7f8c8d' }}>סכום כולל</div>
                </div>
                
                <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#d4edda', borderRadius: '8px' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#27ae60' }}>
                    {formatPrice(payment.paidAmount)}
                  </div>
                  <div style={{ color: '#27ae60' }}>שולם</div>
                </div>
                
                <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f8d7da', borderRadius: '8px' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#e74c3c' }}>
                    {formatPrice(payment.remainingAmount)}
                  </div>
                  <div style={{ color: '#e74c3c' }}>יתרה לתשלום</div>
                </div>
              </div>

              {/* Next Payment */}
              {payment.nextPaymentDate && (
                <div style={{
                  backgroundColor: '#fff3cd',
                  padding: '1rem',
                  borderRadius: '8px',
                  marginBottom: '1rem',
                  border: '1px solid #ffeaa7'
                }}>
                  <strong>התשלום הבא:</strong> {formatPrice(payment.nextPaymentAmount || 0)} 
                  עד {new Date(payment.nextPaymentDate).toLocaleDateString('he-IL')}
                </div>
              )}

              {/* Payment Schedule */}
              <h4 style={{ color: '#2c3e50', marginBottom: '1rem' }}>לוח תשלומים</h4>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8f9fa' }}>
                      <th style={{ padding: '0.75rem', textAlign: 'right', border: '1px solid #ddd' }}>תאריך</th>
                      <th style={{ padding: '0.75rem', textAlign: 'right', border: '1px solid #ddd' }}>סכום</th>
                      <th style={{ padding: '0.75rem', textAlign: 'right', border: '1px solid #ddd' }}>תיאור</th>
                      <th style={{ padding: '0.75rem', textAlign: 'center', border: '1px solid #ddd' }}>סטטוס</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payment.paymentSchedule.map((item, index) => (
                      <tr key={index}>
                        <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>
                          {new Date(item.dueDate).toLocaleDateString('he-IL')}
                        </td>
                        <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>
                          {formatPrice(item.amount)}
                        </td>
                        <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>
                          {item.description}
                        </td>
                        <td style={{ padding: '0.75rem', border: '1px solid #ddd', textAlign: 'center' }}>
                          <span style={{
                            padding: '0.25rem 0.75rem',
                            borderRadius: '15px',
                            fontSize: '0.8rem',
                            fontWeight: 'bold',
                            backgroundColor: item.isPaid ? '#d4edda' : '#f8d7da',
                            color: item.isPaid ? '#27ae60' : '#e74c3c'
                          }}>
                            {item.isPaid ? 'שולם' : 'לא שולם'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          backgroundColor: 'white',
          borderRadius: '12px'
        }}>
          <h3>אין דוחות תשלומים</h3>
          <p style={{ color: '#7f8c8d' }}>דוחות התשלומים יופיעו כאן לאחר רכישת דירה</p>
        </div>
      )}
    </div>
  );
};

// Main CustomerArea Component
export const CustomerArea: React.FC = () => {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const customerData = localStorage.getItem('customer');
    if (!customerData) {
      navigate('/customer/login');
      return;
    }
    
    try {
      setCustomer(JSON.parse(customerData));
    } catch (error) {
      navigate('/customer/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('customer');
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  if (!customer) {
    return <div>טוען...</div>;
  }

  return (
    <div style={{ padding: '2rem', backgroundColor: '#f8f9fa', minHeight: '80vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          marginBottom: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h2 style={{ color: '#2c3e50', margin: 0 }}>אזור לקוחות</h2>
            <p style={{ color: '#7f8c8d', margin: '0.25rem 0 0 0' }}>
              {customer.email}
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
              cursor: 'pointer'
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
              { path: '/customer/dashboard', label: 'לוח בקרה', icon: '📊' },
              { path: '/customer/projects', label: 'הפרויקטים שלי', icon: '🏢' },
              { path: '/customer/inquiries', label: 'פניות', icon: '💬' },
              { path: '/customer/payments', label: 'תשלומים', icon: '💰' }
            ].map(tab => (
              <Link
                key={tab.path}
                to={tab.path}
                style={{
                  flex: '1',
                  minWidth: '200px',
                  padding: '1rem',
                  textDecoration: 'none',
                  backgroundColor: isActive(tab.path) ? '#3498db' : 'transparent',
                  color: isActive(tab.path) ? 'white' : '#2c3e50',
                  borderBottom: isActive(tab.path) ? 'none' : '1px solid #ecf0f1',
                  fontWeight: isActive(tab.path) ? 'bold' : 'normal',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  justifyContent: 'center',
                  transition: 'all 0.2s'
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
          <Route path="dashboard" element={<CustomerDashboard customer={customer} />} />
          <Route path="projects" element={<CustomerProjects customer={customer} />} />
          <Route path="inquiries" element={<CustomerInquiries customer={customer} />} />
          <Route path="payments" element={<CustomerPayments customer={customer} />} />
          <Route path="/" element={<CustomerDashboard customer={customer} />} />
        </Routes>
      </div>
    </div>
  );
};