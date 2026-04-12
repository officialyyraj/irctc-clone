import React, { useState, useEffect } from 'react';
import { useApp } from '../App';

const NavIcon = ({ d }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

export default function Navbar() {
  const { page, navigate, user, setUser } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home', icon: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z' },
    { id: 'trains', label: 'Trains', icon: 'M3 17l.01 0M7 17l.01 0M11 17l.01 0M15 5H5a2 2 0 00-2 2v8a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2h-4' },
    { id: 'history', label: 'My Bookings', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
  ];

  const handleLogout = () => { setUser(null); navigate('home'); };

  const navStyle = {
    position: 'fixed',
    top: 0, left: 0, right: 0,
    zIndex: 1000,
    transition: 'all 0.3s ease',
    borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
    background: scrolled
      ? 'rgba(10,22,40,0.95)'
      : 'linear-gradient(180deg, rgba(10,22,40,0.9) 0%, transparent 100%)',
    backdropFilter: scrolled ? 'blur(20px)' : 'none',
  };

  return (
    <nav style={navStyle}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 70, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <button
          onClick={() => navigate('home')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}
        >
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: 'linear-gradient(135deg, var(--saffron), #ff4500)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(255,107,0,0.4)',
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
            </svg>
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 20, fontWeight: 700, color: 'white', lineHeight: 1 }}>
              Rail<span style={{ color: 'var(--saffron)' }}>Connect</span>
            </div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Book · Travel · Explore
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => navigate(link.id)}
              style={{
                background: page === link.id ? 'rgba(255,107,0,0.15)' : 'transparent',
                border: page === link.id ? '1px solid rgba(255,107,0,0.3)' : '1px solid transparent',
                color: page === link.id ? 'var(--saffron)' : 'rgba(255,255,255,0.7)',
                padding: '8px 16px',
                borderRadius: 8,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 14,
                fontWeight: 500,
                transition: 'all 0.2s',
                fontFamily: 'DM Sans, sans-serif',
              }}
              onMouseEnter={e => { if (page !== link.id) { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'white'; } }}
              onMouseLeave={e => { if (page !== link.id) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; } }}
            >
              <NavIcon d={link.icon} />
              {link.label}
            </button>
          ))}

          <div style={{ width: 1, height: 28, background: 'rgba(255,255,255,0.12)', margin: '0 8px' }} />

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 8, padding: '6px 12px',
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--saffron), #ff4500)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700, color: 'white',
                }}>
                  {user.name[0]}
                </div>
                <span style={{ fontSize: 14, color: 'white', fontWeight: 500 }}>{user.name}</span>
              </div>
              <button className="btn-ghost" onClick={handleLogout} style={{ fontSize: 13, padding: '6px 12px' }}>
                Logout
              </button>
            </div>
          ) : (
            <button className="btn-primary" onClick={() => navigate('login')} style={{ padding: '9px 22px', fontSize: 14 }}>
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}