// src/components/Navbar.tsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav style={{
     backgroundImage: "url('https://images.unsplash.com/photo-1514565131-fce0801e5785?w=1600&q=80')",
//  backgroundColor: 'rgba(218, 218, 218, 0.3)',  // שכבה כהה מעל התמונה
//   backgroundBlendMode: 'overlay' ,
      padding: '1rem 0',  // שינוי מ-7rem ל-1rem כדי שהלינקים יהיו למעלה
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      minHeight: '400px' , // שומר על הגובה של התמונה
   
    }}>
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.3)' , // שכבה לבנה חצי שקופה מעל התמונה
      
        margin: '0 auto',
        padding: '0 1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',  // שינוי מ-center ל-flex-start כדי שיהיה למעלה
        paddingTop: '1rem'
      }}>
        {/* Logo */}
        <Link 
          to="/" 
          style={{ 
            fontSize: '1.8rem', 
            fontWeight: 'bold', 
            textDecoration: 'none',
            color: 'white'
          }}
        >
        <img  src="/public/logo.png"  style={{ width: 'auto', 
            height: '150px',  // קצת יותר קטן
            objectFit: 'cover',
            padding:'0px'}}/>
        </Link>

        {/* Desktop Menu */}
        <div style={{ 
          display: isMobile ? 'none' : 'flex', 
          gap: '2rem', 
          alignItems: 'center'
        }}>
          <Link 
            to="/" 
            style={{ 
            fontSize:'1.2rem',
            textDecoration: 'none', 
            color: isActive('/') ? '#013a60ff' : 'white',
            fontWeight: isActive('/') ? 'bold' : 'normal'
            }}
          >
            בית
          </Link>
          <Link 
            to="/projects" 
            style={{ 
               fontSize:'1.2rem',
              textDecoration: 'none', 
              color: isActive('/projects') ? '#013a60ff' : 'white',
              fontWeight: isActive('/projects') ? 'bold' : 'normal'
            }}
          >
            פרויקטים
          </Link>
          <Link 
            to="/search" 
            style={{ 
               fontSize:'1.2rem',
              textDecoration: 'none', 
              color: isActive('/search') ? '#013a60ff' : 'white',
              fontWeight: isActive('/search') ? 'bold' : 'normal'
            }}
          >
            חיפוש דירות
          </Link>
          
          {/* Customer Area */}
          <Link 
            to="/customer/login" 
            style={{
               fontSize:'1.2rem',
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              backgroundColor: '#3498db',
              color: 'white',
                borderRadius: '10px',
                              boxShadow: '0 4px 15px rgba(144, 145, 160, 0.3)' 
            }}
                 onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#5f93c7ff'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#3498db'}
          >
            אזור לקוחות
          </Link>

          {/* Admin Login */}
          <Link 
            to="/admin/login" 
            style={{
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              backgroundColor: '#013a60ff',
              color: 'white',
              borderRadius: '10px',
              fontSize:'1.2rem',
              fontWeight: 'bold',
              transition: 'backgroundColor 0.2s',
              boxShadow: '0 4px 15px rgba(144, 145, 160, 0.3)'  // צל אדום
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#42698fff'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#013a60ff'}
          >
            ניהול
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{
            display: isMobile ? 'block' : 'none',
            background: 'none',
            border: 'none',
            color: 'white',
            fontSize: '1.5rem',
            cursor: 'pointer'
          }}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && isMobile && (
        <div style={{
          backgroundColor: 'rgba(52, 73, 94, 0.9)',
          padding: '1rem'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Link 
              to="/" 
              style={{ color: 'white', textDecoration: 'none', padding: '0.5rem 0' }}
              onClick={() => setIsMenuOpen(false)}
            >
              בית
            </Link>
            <Link 
              to="/projects" 
              style={{ color: 'white', textDecoration: 'none', padding: '0.5rem 0' }}
              onClick={() => setIsMenuOpen(false)}
            >
              פרויקטים
            </Link>
            <Link 
              to="/search" 
              style={{ color: 'white', textDecoration: 'none', padding: '0.5rem 0' }}
              onClick={() => setIsMenuOpen(false)}
            >
              חיפוש דירות
            </Link>
            <Link 
              to="/customer/login" 
              style={{ color: 'white', textDecoration: 'none', padding: '0.5rem 0' }}
              onClick={() => setIsMenuOpen(false)}
            >
              אזור לקוחות
            </Link>
            <Link 
              to="/admin/login" 
              style={{ color: 'white', textDecoration: 'none', padding: '0.5rem 0' }}
              onClick={() => setIsMenuOpen(false)}
            >
              ניהול
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};