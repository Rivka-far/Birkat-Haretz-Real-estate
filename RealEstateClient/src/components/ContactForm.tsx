import React, { useState } from 'react';
import { contactApi } from '../services/api';

interface Props {
  apartmentId?: string;
  projectId?: string;
}

export const ContactForm: React.FC<Props> = ({ apartmentId, projectId }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    try {
      await contactApi.sendMessage({
        ...formData,
        apartmentId,
        projectId
      });
      setMessage('הודעה נשלחה בהצלחה! ניצור איתך קשר בקרוב');
      setFormData({ name: '', phone: '', email: '', message: '' });
    } catch (error) {
      setMessage('שגיאה בשליחת ההודעה. נסה שוב מאוחר יותר');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>יצירת קשר</h3>
      <p style={{ marginBottom: '2rem', color: '#7f8c8d' }}>
        השאירו פרטים ונחזור אליכם בהקדם
      </p>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          type="text"
          placeholder="שם מלא *"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          required
          style={{
            padding: '0.75rem',
            border: '2px solid #bdc3c7',
            borderRadius: '6px',
            fontSize: '1rem',
            transition: 'border-color 0.2s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#3498db'}
          onBlur={(e) => e.target.style.borderColor = '#bdc3c7'}
        />
        
        <input
          type="tel"
          placeholder="טלפון *"
          value={formData.phone}
          onChange={(e) => setFormData({...formData, phone: e.target.value})}
          required
          style={{
            padding: '0.75rem',
            border: '2px solid #bdc3c7',
            borderRadius: '6px',
            fontSize: '1rem',
            transition: 'border-color 0.2s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#3498db'}
          onBlur={(e) => e.target.style.borderColor = '#bdc3c7'}
        />
        
        <input
          type="email"
          placeholder="אימייל *"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          required
          style={{
            padding: '0.75rem',
            border: '2px solid #bdc3c7',
            borderRadius: '6px',
            fontSize: '1rem',
            transition: 'border-color 0.2s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#3498db'}
          onBlur={(e) => e.target.style.borderColor = '#bdc3c7'}
        />
        
        <textarea
          placeholder="הודעה (אופציונלי)"
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
          rows={4}
          style={{
            padding: '0.75rem',
            border: '2px solid #bdc3c7',
            borderRadius: '6px',
            fontSize: '1rem',
            resize: 'vertical',
            fontFamily: 'inherit',
            transition: 'border-color 0.2s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#3498db'}
          onBlur={(e) => e.target.style.borderColor = '#bdc3c7'}
        />
        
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
          onMouseOver={(e) => {
            if (!loading) e.currentTarget.style.backgroundColor = '#2980b9';
          }}
          onMouseOut={(e) => {
            if (!loading) e.currentTarget.style.backgroundColor = '#3498db';
          }}
        >
          {loading ? 'שולח...' : 'שלח הודעה'}
        </button>
      </form>
      
      {message && (
        <div style={{
          marginTop: '1rem',
          padding: '1rem',
          backgroundColor: message.includes('שגיאה') ? '#fadbd8' : '#d5f4e6',
          color: message.includes('שגיאה') ? '#e74c3c' : '#27ae60',
          borderRadius: '6px',
          border: `2px solid ${message.includes('שגיאה') ? '#e74c3c' : '#27ae60'}`
        }}>
          {message}
        </div>
      )}
    </div>
  );
};