// src/pages/CustomerLogin.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../services/api';

export const CustomerLogin: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authApi.customerLogin(formData.email, formData.phone);
      
      // Store customer data in localStorage
      localStorage.setItem('customer', JSON.stringify(response.data.customer));
      
      // Navigate to customer area
      navigate('/customer/dashboard');
    } catch (error: any) {
      setError(error.response?.data?.error || 'שגיאה בהתחברות');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f8f9fa',
      padding: '2rem'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '3rem',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        maxWidth: '400px',
        width: '100%'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>אזור לקוחות</h1>
          <p style={{ color: '#7f8c8d' }}>
            התחבר לצפות בפרויקטים שלך, פניות ודוחות תשלומים
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ 
              display: 'block', 
              marginBottom: '0.5rem', 
              fontWeight: 'bold',
              color: '#2c3e50'
            }}>
              כתובת אימייל
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #bdc3c7',
                borderRadius: '6px',
                fontSize: '1rem',
                transition: 'border-color 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = '#3498db'}
              onBlur={(e) => e.target.style.borderColor = '#bdc3c7'}
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label style={{ 
              display: 'block', 
              marginBottom: '0.5rem', 
              fontWeight: 'bold',
              color: '#2c3e50'
            }}>
              מספר טלפון
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #bdc3c7',
                borderRadius: '6px',
                fontSize: '1rem',
                transition: 'border-color 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = '#3498db'}
              onBlur={(e) => e.target.style.borderColor = '#bdc3c7'}
              placeholder="050-1234567"
            />
          </div>

          {error && (
            <div style={{
              padding: '1rem',
              backgroundColor: '#fadbd8',
              color: '#e74c3c',
              borderRadius: '6px',
              border: '1px solid #e74c3c'
            }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '1rem',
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
            {loading ? 'מתחבר...' : 'התחבר'}
          </button>
        </form>

        <div style={{
          marginTop: '2rem',
          padding: '1rem',
          backgroundColor: '#e8f4fd',
          borderRadius: '6px',
          fontSize: '0.9rem',
          color: '#2c3e50'
        }}>
          <strong>הערה:</strong> אם אין לך חשבון עדיין, הוא ייווצר אוטומטית עם הפרטים שתזין.
        </div>
      </div>
    </div>
  );
};