// src/pages/Home.tsx
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { projectsApi } from '../services/api';
import { ProjectCard } from '../components/ProjectCard';
import { QuickSearch } from '../components/QuickSearch';
import type { Project } from '../types';

export const Home: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await projectsApi.getAll();
        // Show only active projects (not completed) - max 3
        const activeProjects = response.data
          .filter(p => p.status !== 'הושלם')
          .slice(0, 3);
        setProjects(activeProjects);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const handleQuickSearch = (filters: any) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value.toString());
    });
    navigate(`/search?${params.toString()}`);
  };

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>טוען פרויקטים...</h2>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section style={{   marginBottom: '0.5rem',
        // backgroundColor: '#c4ced4ff',
        color: '#013a60ff',
        padding: '2rem 2rem',
        textAlign: 'center',
        // backgroundImage: 'linear-gradient(135deg, #7eb9e1ff 0%, #7ab3d8ff 100%)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 'bold' }}>
           ברכת הארץ - הבית שלך מתחיל כאן
          </h1>
          <p  style={{ fontSize: '1.4rem', marginBottom: '2rem', opacity: 0.9 }}>
חברת ברכת הארץ בבעלות הרב מנחם כרמל,פועלת כבר עשרות שנים. בכל אחד מהפרויקטים היוקרתיים אותם בנתה החברה, ניכר שילוב של תכנון מוקפד וסטנדרט בניה גבוה. הניסיון הרב של החברה, הוביל לבניית שורת מיזמי נדל"ן מרשימים המציבים את 'ברכת הארץ' כחברת יזמית מובילה ופורצת דרך.

'ברכת הארץ' מתמחה בייזום ובניית פרויקטים יוקרתיים.


          </p>
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link 
              to="/search"
              style={{
                padding: '1rem 2rem',
                backgroundColor: '#8bd0ffff',
                color: '#013a60ff',
                textDecoration: 'none',
                borderRadius: '8px',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s'
              }}
              onMouseOver={(e) => {e.currentTarget.style.transform = 'translateY(-2px)'
                , e.currentTarget.style.backgroundColor = '#2a8cceff';
                e.currentTarget.style.color = '#ffffffff';
              }}
              onMouseOut={(e) =>{e.currentTarget.style.transform = 'translateY(0)',
                  e.currentTarget.style.backgroundColor = '#8bd0ffff';
              e.currentTarget.style.color =  '#013a60ff';
              }}
            >
              🔍 חיפוש דירות
            </Link>
            <Link 
              to="/projects"
               style={{
                padding: '1rem 2rem',
                backgroundColor: '#8bd0ffff',
                color: '#013a60ff',
                textDecoration: 'none',
                borderRadius: '8px',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s'
              }}
              onMouseOver={(e) => {e.currentTarget.style.transform = 'translateY(-2px)'
                , e.currentTarget.style.backgroundColor = '#2a8cceff';
                e.currentTarget.style.color = '#ffffffff';
              }}
              onMouseOut={(e) =>{e.currentTarget.style.transform = 'translateY(0)',
                  e.currentTarget.style.backgroundColor = '#8bd0ffff';
              e.currentTarget.style.color =  '#013a60ff';
              }}
            >
              🏢 צפה בפרויקטים
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Search Section */}
      <section style={{ padding: '3rem 2rem', backgroundColor: '#f8f9fa' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#2c3e50' }}>
            חיפוש מהיר
          </h2>
          <QuickSearch onSearch={handleQuickSearch} />
        </div>
      </section>

      {/* Featured Projects Section */}
      <section style={{ padding: '3rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ color: '#2c3e50', marginBottom: '1rem' }}>
              פרויקטים פעילים
            </h2>
            <p style={{ color: '#7f8c8d', fontSize: '1.1rem' }}>
              הפרויקטים החדשים והמתקדמים ביותר שלנו
            </p>
          </div>
          
          {projects.length > 0 ? (
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
              gap: '2rem',
              marginBottom: '2rem'
            }}>
              {projects.map(project => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <p style={{ color: '#7f8c8d', fontSize: '1.1rem' }}>
                אין פרויקטים פעילים כרגע
              </p>
            </div>
          )}

          <div style={{ textAlign: 'center' }}>
            <Link 
              to="/projects"
              style={{
                display: 'inline-block',
                padding: '1rem 2rem',
                backgroundColor: '#2c3e50',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '8px',
                fontSize: '1.1rem',
                transition: 'backgroundColor 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#34495e'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#2c3e50'}
            >
              צפה בכל הפרויקטים →
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section style={{ padding: '3rem 2rem', backgroundColor: '#ecf0f1' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', color: '#2c3e50' }}>
            השירותים שלנו
          </h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '2rem' 
          }}>
            <div style={{
              backgroundColor: 'white',
              padding: '2rem',
              borderRadius: '12px',
              textAlign: 'center',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏠</div>
              <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>מגוון פרויקטים</h3>
              <p style={{ color: '#7f8c8d' }}>
                פרויקטים מגוונים בכל רחבי הארץ - מדירות יוקרה ועד בתי משפחה
              </p>
            </div>

            <div style={{
              backgroundColor: 'white',
              padding: '2rem',
              borderRadius: '12px',
              textAlign: 'center',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📱</div>
              <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>מעקב בזמן אמת</h3>
              <p style={{ color: '#7f8c8d' }}>
                עקבו אחר התקדמות הבנייה והתשלומים שלכם באזור הלקוחות
              </p>
            </div>

            <div style={{
              backgroundColor: 'white',
              padding: '2rem',
              borderRadius: '12px',
              textAlign: 'center',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤝</div>
              <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>ליווי מלא</h3>
              <p style={{ color: '#7f8c8d' }}>
                ליווי מקצועי לאורך כל התהליך - מהחיפוש ועד קבלת המפתחות
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};