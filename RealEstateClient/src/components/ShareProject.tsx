import React, { useState } from 'react';
import { contactApi } from '../services/api';

interface Props {
  projectId?: string;
  apartmentId?: string;
  projectName?: string;
  apartmentInfo?: string;
}

export const ShareProject: React.FC<Props> = ({ 
  projectId, 
  apartmentId, 
  projectName = "פרויקט", 
  apartmentInfo 
}) => {
  const [shareData, setShareData] = useState({
    senderEmail: '',
    recipientEmail: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleShare = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    try {
      await contactApi.share({
        projectId,
        apartmentId,
        senderEmail: shareData.senderEmail,
        recipientEmail: shareData.recipientEmail,
        message: shareData.message
      });
      setMessage('הקישור נשלח בהצלחה לחבר שלך!');
      setShareData({ senderEmail: '', recipientEmail: '', message: '' });
    } catch (error) {
      setMessage('שגיאה בשליחת השיתוף. נסה שוב מאוחר יותר');
    } finally {
      setLoading(false);
    }
  };

  const shareUrl = window.location.href;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setMessage('הקישור הועתק בהצלחה!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('לא ניתן להעתיק. נסה שוב');
    }
  };

  return (
    <div style={{
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>
        שתף את {apartmentInfo || projectName}
      </h3>
      
      {/* Quick Copy */}
      <div style={{
        backgroundColor: '#f8f9fa',
        padding: '1rem',
        borderRadius: '6px',
        marginBottom: '2rem'
      }}>
        <p style={{ marginBottom: '1rem', color: '#7f8c8d', fontSize: '0.9rem' }}>
          העתק קישור לשיתוף מהיר:
        </p>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            type="text"
            value={shareUrl}
            readOnly
            style={{
              flex: 1,
              padding: '0.5rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '0.9rem',
              backgroundColor: 'white'
            }}
          />
          <button
            onClick={copyToClipboard}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#17a2b8',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '0.9rem'
            }}
          >
            העתק
          </button>
        </div>
      </div>

      {/* Email Share */}
      <form onSubmit={handleShare} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <p style={{ color: '#7f8c8d', marginBottom: '0.5rem' }}>
          או שלח בימייל לחבר:
        </p>
        
        <input
          type="email"
          placeholder="האימייל שלך *"
          value={shareData.senderEmail}
          onChange={(e) => setShareData({...shareData, senderEmail: e.target.value})}
          required
          style={{
            padding: '0.75rem',
            border: '2px solid #bdc3c7',
            borderRadius: '6px',
            fontSize: '1rem'
          }}
        />
        
        <input
          type="email"
          placeholder="אימייל של החבר *"
          value={shareData.recipientEmail}
          onChange={(e) => setShareData({...shareData, recipientEmail: e.target.value})}
          required
          style={{
            padding: '0.75rem',
            border: '2px solid #bdc3c7',
            borderRadius: '6px',
            fontSize: '1rem'
          }}
        />
        
        <textarea
          placeholder={`הודעה אישית (אופציונלי)\nכברירת מחדל: "מצאתי ${apartmentInfo || projectName} מעניין ורציתי לשתף איתך"`}
          value={shareData.message}
          onChange={(e) => setShareData({...shareData, message: e.target.value})}
          rows={3}
          style={{
            padding: '0.75rem',
            border: '2px solid #bdc3c7',
            borderRadius: '6px',
            fontSize: '1rem',
            resize: 'vertical',
            fontFamily: 'inherit'
          }}
        />
        
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '1rem',
            backgroundColor: loading ? '#bdc3c7' : '#e67e22',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'backgroundColor 0.2s'
          }}
        >
          {loading ? 'שולח...' : 'שלח לחבר'}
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