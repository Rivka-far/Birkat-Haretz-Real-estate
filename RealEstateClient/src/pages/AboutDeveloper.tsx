import { useState } from 'react';

export const AboutDeveloper = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e:any) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setForm({ name: '', email: '', phone: '', message: '' });
      setSent(false);
    }, 3000);
  };

  return (
    <div style={{ padding: '3rem 2rem', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        {/* Logo */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          color: 'white',
          padding: '2rem 1rem',
          borderRadius: '20px',
          textAlign: 'center',
          marginBottom: '3rem',
          boxShadow: '0 10px 30px rgba(102,126,234,0.3)'
        }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            margin: '0 0 0.5rem 0',
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontStyle: 'italic',
            fontWeight: '300',
            letterSpacing: '3px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
          }}>
            Riki Farbstein
          </h1>
          <div style={{
            width: '100px',
            height: '2px',
            background: 'white',
            margin: '1rem auto',
            opacity: '0.7'
          }}></div>
          <p style={{ 
            fontSize: '2rem', 
            margin: 0,
            fontWeight: '300',
            letterSpacing: '1px'
          }}>
            בניית מערכות שיווק וניהול לחברות ועסקים
          </p>
        </div>

        {/* About */}
        <div style={{ 
          background: 'white', 
          padding: '2rem', 
          borderRadius: '15px', 
          marginBottom: '2rem',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>

            
          <h2 style={{ color:  ' #764ba2' }}>אודות</h2>

          <p style={{ lineHeight: '1.8', color: '#555' , fontSize: '1.3rem', }}>
             מתמחה בבניית פתרונות דיגיטליים במערכות ניהול ושיווק מותאמות אישית
          </p>
        </div>

        {/* Services */}
        <div style={{ 
          background: 'white', 
          padding: '2rem', 
          borderRadius: '15px', 
          marginBottom: '2rem',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color:  ' #764ba2' }}> השירותים שלי</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {['CRM מערכות ניהול ', 'אתרי שיווק', 'Web אפליקציות ', ' UI/UX עיצוב '].map(s => (
              <div key={s} style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
                 {s}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div style={{ 
          background: 'white', 
          padding: '2rem', 
          borderRadius: '15px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color:  ' #764ba2' , marginBottom: '1.5rem' }}>יצירת קשר</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input
              placeholder="שם מלא"
              value={form.name}
              onChange={(e) => setForm({...form, name: e.target.value})}
              style={{
                padding: '0.8rem',
                border: '2px solid #ddd',
                borderRadius: '8px',
                fontSize: '1rem'
              }}
            />
            
            <input
              type="email"
              placeholder="אימייל"
              value={form.email}
              onChange={(e) => setForm({...form, email: e.target.value})}
              style={{
                padding: '0.8rem',
                border: '2px solid #ddd',
                borderRadius: '8px',
                fontSize: '1rem'
              }}
            />
            
            <input
              type="tel"
              placeholder="טלפון"
              value={form.phone}
              onChange={(e) => setForm({...form, phone: e.target.value})}
              style={{
                padding: '0.8rem',
                border: '2px solid #ddd',
                borderRadius: '8px',
                fontSize: '1rem'
              }}
            />
            
            <textarea
              placeholder="ספר לי על הפרויקט שלך..."
              value={form.message}
              onChange={(e) => setForm({...form, message: e.target.value})}
              rows={4}
              style={{
                padding: '0.8rem',
                border: '2px solid #ddd',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
            />
            
            <button
              onClick={handleSubmit}
              style={{
                padding: '1rem',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              שלח הודעה
            </button>
          </div>

          {sent && (
            <div style={{
              marginTop: '1rem',
              padding: '1rem',
              background: '#d4edda',
              color: '#155724',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              ההודעה נשלחה בהצלחה!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};