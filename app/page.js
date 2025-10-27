'use client';

import { useState } from 'react';

export default function Home() {
  const [activeClass, setActiveClass] = useState(null);

  const classes = [
    { id: 1, name: 'Hatha Yoga', time: 'Mon, Wed, Fri - 7:00 AM', level: 'Beginner', instructor: 'Sarah Johnson' },
    { id: 2, name: 'Vinyasa Flow', time: 'Tue, Thu - 6:30 PM', level: 'Intermediate', instructor: 'Michael Chen' },
    { id: 3, name: 'Yin Yoga', time: 'Sat - 9:00 AM', level: 'All Levels', instructor: 'Emma Williams' },
    { id: 4, name: 'Power Yoga', time: 'Mon, Wed - 6:00 PM', level: 'Advanced', instructor: 'David Martinez' },
    { id: 5, name: 'Restorative Yoga', time: 'Sun - 10:00 AM', level: 'All Levels', instructor: 'Lisa Anderson' },
    { id: 6, name: 'Meditation & Breathwork', time: 'Daily - 8:00 AM', level: 'All Levels', instructor: 'Raj Patel' },
  ];

  const benefits = [
    { icon: '🧘', title: 'Flexibility', desc: 'Improve range of motion and reduce stiffness' },
    { icon: '💪', title: 'Strength', desc: 'Build core strength and muscle tone' },
    { icon: '🧠', title: 'Mental Clarity', desc: 'Reduce stress and enhance focus' },
    { icon: '❤️', title: 'Heart Health', desc: 'Lower blood pressure and improve circulation' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      {/* Navigation */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 50px',
        background: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(10px)',
      }}>
        <h1 style={{ color: 'white', margin: 0, fontSize: '28px' }}>🧘 Yoga Hub</h1>
        <div style={{ display: 'flex', gap: '30px' }}>
          {['Classes', 'Schedule', 'About', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{
              color: 'white',
              textDecoration: 'none',
              fontSize: '16px',
              fontWeight: '500',
              transition: 'opacity 0.3s',
            }} onMouseOver={(e) => e.target.style.opacity = '0.7'}
               onMouseOut={(e) => e.target.style.opacity = '1'}>
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        textAlign: 'center',
        padding: '100px 20px',
        color: 'white',
      }}>
        <h2 style={{
          fontSize: '56px',
          margin: '0 0 20px 0',
          fontWeight: '700',
        }}>Find Your Inner Peace</h2>
        <p style={{
          fontSize: '20px',
          margin: '0 0 40px 0',
          opacity: '0.9',
        }}>Join our community and transform your mind, body, and soul</p>
        <button style={{
          padding: '15px 40px',
          fontSize: '18px',
          background: 'white',
          color: '#667eea',
          border: 'none',
          borderRadius: '30px',
          cursor: 'pointer',
          fontWeight: '600',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          transition: 'transform 0.3s',
        }} onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
           onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}>
          Start Your Journey
        </button>
      </section>

      {/* Benefits Section */}
      <section id="about" style={{
        padding: '80px 50px',
        background: 'white',
      }}>
        <h3 style={{
          textAlign: 'center',
          fontSize: '40px',
          marginBottom: '60px',
          color: '#333',
        }}>Benefits of Yoga</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '30px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}>
          {benefits.map((benefit, idx) => (
            <div key={idx} style={{
              padding: '30px',
              textAlign: 'center',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '15px',
              color: 'white',
              transition: 'transform 0.3s',
              cursor: 'pointer',
            }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
               onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ fontSize: '50px', marginBottom: '15px' }}>{benefit.icon}</div>
              <h4 style={{ fontSize: '24px', margin: '0 0 10px 0' }}>{benefit.title}</h4>
              <p style={{ fontSize: '16px', opacity: '0.9', margin: 0 }}>{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Classes Section */}
      <section id="classes" style={{
        padding: '80px 50px',
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      }}>
        <h3 style={{
          textAlign: 'center',
          fontSize: '40px',
          marginBottom: '60px',
          color: 'white',
        }}>Our Classes</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '25px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}>
          {classes.map((cls) => (
            <div key={cls.id}
                 onClick={() => setActiveClass(activeClass === cls.id ? null : cls.id)}
                 style={{
              padding: '30px',
              background: 'white',
              borderRadius: '15px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              transform: activeClass === cls.id ? 'scale(1.05)' : 'scale(1)',
              boxShadow: activeClass === cls.id ? '0 15px 40px rgba(0,0,0,0.3)' : '0 5px 20px rgba(0,0,0,0.1)',
            }}>
              <h4 style={{ fontSize: '24px', margin: '0 0 15px 0', color: '#333' }}>{cls.name}</h4>
              <p style={{ margin: '10px 0', color: '#666', fontSize: '16px' }}>⏰ {cls.time}</p>
              <p style={{ margin: '10px 0', color: '#666', fontSize: '16px' }}>📊 {cls.level}</p>
              <p style={{ margin: '10px 0', color: '#666', fontSize: '16px' }}>👤 {cls.instructor}</p>
              {activeClass === cls.id && (
                <button style={{
                  marginTop: '15px',
                  padding: '10px 25px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: '600',
                }}>
                  Book Now
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{
        padding: '80px 50px',
        background: 'white',
        textAlign: 'center',
      }}>
        <h3 style={{
          fontSize: '40px',
          marginBottom: '20px',
          color: '#333',
        }}>Get In Touch</h3>
        <p style={{
          fontSize: '18px',
          color: '#666',
          marginBottom: '40px',
        }}>Ready to begin your yoga journey? Contact us today!</p>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '50px',
          flexWrap: 'wrap',
        }}>
          <div>
            <p style={{ fontSize: '18px', color: '#333', fontWeight: '600' }}>📧 Email</p>
            <p style={{ color: '#666' }}>hello@yogahub.com</p>
          </div>
          <div>
            <p style={{ fontSize: '18px', color: '#333', fontWeight: '600' }}>📞 Phone</p>
            <p style={{ color: '#666' }}>(555) 123-4567</p>
          </div>
          <div>
            <p style={{ fontSize: '18px', color: '#333', fontWeight: '600' }}>📍 Location</p>
            <p style={{ color: '#666' }}>123 Wellness Street, Mindful City</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '30px',
        background: '#333',
        color: 'white',
        textAlign: 'center',
      }}>
        <p style={{ margin: 0 }}>© 2024 Yoga Hub. All rights reserved. Namaste 🙏</p>
      </footer>
    </div>
  );
}
