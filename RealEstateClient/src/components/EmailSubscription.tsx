// src/components/EmailSubscription.tsx
import React, { useState } from 'react';
import { contactApi } from '../services/api';

interface Props {
  projectId?: string;
}

export const EmailSubscription: React.FC<Props> = ({ projectId }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    try {
      await contactApi.subscribe(email, projectId);
      setMessage('נרשמת בהצלחה לקבלת עדכונים!');
      setEmail('');
    } catch (error) {
      setMessage('שגיאה ברישום. נסה שוב מאוחר יותר');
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
      <h3 style={{ marginBottom: '1rem', color: '#2c3e50' }}>
        עדכונים במייל
      </h3>
      <p style={{ marginBottom: '1.5rem', color: '#7f8c8d', fontSize: '0.95rem' }}>
        הירשם לקבלת עדכונים על התקדמות הבנייה, מועדי מסירה ומבצעים מיוחדים
      </p>
      
      <form onSubmit={handleSubscribe} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          type="email"
          placeholder="כתובת האימייל שלך"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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
        
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '0.75rem',
            backgroundColor: loading ? '#bdc3c7' : '#27ae60',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '1rem',
            fontWeight: 'bold',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'backgroundColor 0.2s'
          }}
          onMouseOver={(e) => {
            if (!loading) e.currentTarget.style.backgroundColor = '#229954';
          }}
          onMouseOut={(e) => {
            if (!loading) e.currentTarget.style.backgroundColor = '#27ae60';
          }}
        >
          {loading ? 'נרשם...' : 'הירשם לעדכונים'}
        </button>
      </form>
      
      {message && (
        <div style={{
          marginTop: '1rem',
          padding: '0.75rem',
          backgroundColor: message.includes('שגיאה') ? '#fadbd8' : '#d5f4e6',
          color: message.includes('שגיאה') ? '#e74c3c' : '#27ae60',
          borderRadius: '6px',
          fontSize: '0.9rem',
          border: `1px solid ${message.includes('שגיאה') ? '#e74c3c' : '#27ae60'}`
        }}>
          {message}
        </div>
      )}
    </div>
  );
};