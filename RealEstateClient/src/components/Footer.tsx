// src/components/Footer.tsx
import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer style={{
      backgroundColor: '#2c3e50',
      color: 'white',
      padding: '3rem 2rem 1rem',
      marginTop: '4rem'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          
          {/* Company Info */}
          <div>
            <h3 style={{ marginBottom: '1rem' }}>ברכת הארץ בע"מ</h3>
            <p style={{ color: '#bdc3c7', lineHeight: '1.6' }}>
              המובילים בתחום הנדל"ן המגורים בישראל. 
              איכות, אמינות ושירות מקצועי לאורך כל הדרך.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ marginBottom: '1rem' }}>קישורים מהירים</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Link to="/" style={{ color: '#bdc3c7', textDecoration: 'none' }}>בית</Link>
              <Link to="/projects" style={{ color: '#bdc3c7', textDecoration: 'none' }}>פרויקטים</Link>
              <Link to="/search" style={{ color: '#bdc3c7', textDecoration: 'none' }}>חיפוש דירות</Link>
              <Link to="/customer/login" style={{ color: '#bdc3c7', textDecoration: 'none' }}>אזור לקוחות</Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 style={{ marginBottom: '1rem' }}>יצירת קשר</h3>
            <div style={{ color: '#bdc3c7' }}>
              <p>☎️ טלפון: 03-5192007</p>
              <p>📍 כתובת: רחוב המכבים 59, בני ברק</p>
              <p>🕐 שעות פעילות: א׳-ה׳ 08:00-15:00</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid #34495e',
          paddingTop: '1rem',
          textAlign: 'center',
          color: '#bdc3c7',
          fontSize: '0.9rem'
        }}>
          <p>© כל הזכויות שמורות לברכת הארץ בע"מ 2025</p>
          <p style={{ marginTop: '0.5rem' }}>
  פותח על ידי <Link to="/about-developer" style={{ color: '#3498db', textDecoration: 'none', fontWeight: 'bold' }}>ריקי פרבשטיין</Link>
</p>
        </div>
      </div>
    </footer>
  );
};