import React, { useState } from 'react';
import { useApp } from '../App';
import Card from '../components/Card';

export default function Login() {
  const { navigate, setUser } = useApp();
  const [mode, setMode] = useState('login'); // login | register | otp
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => { const e = { ...prev }; delete e[field]; return e; });
  };

  const validate = () => {
    const e = {};
    if (mode === 'register' && !form.name.trim()) e.name = 'Required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Invalid email';
    if (!form.password || form.password.length < 6) e.password = 'Min 6 characters';
    if (mode === 'register' && !form.phone.match(/^\d{10}$/)) e.phone = '10-digit number required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUser({
        name: form.name || form.email.split('@')[0],
        email: form.email,
        phone: form.phone,
      });
      navigate('home');
    }, 1500);
  };

  const handleOtpLogin = () => {
    if (!form.phone.match(/^\d{10}$/)) {
      setErrors({ phone: '10-digit number required' });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOtpSent(true);
    }, 1000);
  };

  const handleVerifyOtp = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUser({ name: `User ${form.phone.slice(-4)}`, email: '', phone: form.phone });
      navigate('home');
    }, 1200);
  };

  return (
    <div style={{
      paddingTop: 70,
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,107,0,0.1) 0%, transparent 70%), var(--navy)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.03,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
      }} />

      <div style={{ position: 'relative', width: '100%', maxWidth: 460, padding: '24px 20px', animation: 'fadeInUp 0.5s ease' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 56, height: 56, borderRadius: 16, marginBottom: 16,
            background: 'linear-gradient(135deg, var(--saffron), #ff4500)',
            boxShadow: '0 8px 25px rgba(255,107,0,0.4)',
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
            </svg>
          </div>
          <h1 style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 28, fontWeight: 700 }}>
            Rail<span style={{ color: 'var(--saffron)' }}>Connect</span>
          </h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', marginTop: 6 }}>
            {mode === 'login' ? 'Sign in to your account' : 'Create a new account'}
          </p>
        </div>

        <Card padding="28px">
          {/* Mode tabs */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 28, background: 'rgba(255,255,255,0.05)', borderRadius: 10, padding: 4 }}>
            {[
              { id: 'login', label: 'Login' },
              { id: 'register', label: 'Register' },
              { id: 'otp', label: 'OTP Login' },
            ].map(m => (
              <button
                key={m.id}
                onClick={() => { setMode(m.id); setErrors({}); setOtpSent(false); }}
                style={{
                  flex: 1, padding: '9px 4px', borderRadius: 8, border: 'none',
                  background: mode === m.id ? 'linear-gradient(135deg, var(--saffron), #ff4500)' : 'transparent',
                  color: mode === m.id ? 'white' : 'rgba(255,255,255,0.5)',
                  fontSize: 14, fontWeight: mode === m.id ? 700 : 400,
                  cursor: 'pointer', transition: 'all 0.2s',
                  fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.04em',
                  boxShadow: mode === m.id ? '0 4px 15px rgba(255,107,0,0.3)' : 'none',
                }}
              >{m.label}</button>
            ))}
          </div>

          {/* OTP Flow */}
          {mode === 'otp' ? (
            <div>
              {!otpSent ? (
                <>
                  <div className="input-group" style={{ marginBottom: 20 }}>
                    <label>Mobile Number {errors.phone && <span style={{ color: 'var(--red)', fontWeight: 400, textTransform: 'none' }}>– {errors.phone}</span>}</label>
                    <input
                      className="input-field"
                      placeholder="10-digit mobile number"
                      value={form.phone}
                      maxLength={10}
                      onChange={e => update('phone', e.target.value.replace(/\D/, ''))}
                      style={errors.phone ? { borderColor: 'var(--red)' } : {}}
                    />
                  </div>
                  <button className="btn-primary" onClick={handleOtpLogin} disabled={loading} style={{ width: '100%', padding: 14 }}>
                    {loading ? <span className="spinner" /> : 'Send OTP'}
                  </button>
                </>
              ) : (
                <>
                  <div style={{ textAlign: 'center', marginBottom: 24 }}>
                    <div style={{ fontSize: 40, marginBottom: 8 }}>📱</div>
                    <p style={{ color: 'rgba(255,255,255,0.7)' }}>OTP sent to +91 {form.phone}</p>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 4 }}>Demo: any 6 digits work</p>
                  </div>
                  <div className="input-group" style={{ marginBottom: 20 }}>
                    <label>Enter OTP</label>
                    <input
                      className="input-field"
                      placeholder="6-digit OTP"
                      maxLength={6}
                      style={{ textAlign: 'center', fontFamily: 'JetBrains Mono, monospace', fontSize: 24, letterSpacing: '0.3em' }}
                      defaultValue="123456"
                    />
                  </div>
                  <button className="btn-primary" onClick={handleVerifyOtp} disabled={loading} style={{ width: '100%', padding: 14 }}>
                    {loading ? <span className="spinner" /> : 'Verify & Login'}
                  </button>
                </>
              )}
            </div>
          ) : (
            /* Email/Password form */
            <div>
              {mode === 'register' && (
                <div className="input-group" style={{ marginBottom: 16 }}>
                  <label>Full Name {errors.name && <span style={{ color: 'var(--red)', fontWeight: 400, textTransform: 'none' }}>– {errors.name}</span>}</label>
                  <input
                    className="input-field"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={e => update('name', e.target.value)}
                    style={errors.name ? { borderColor: 'var(--red)' } : {}}
                  />
                </div>
              )}
              <div className="input-group" style={{ marginBottom: 16 }}>
                <label>Email Address {errors.email && <span style={{ color: 'var(--red)', fontWeight: 400, textTransform: 'none' }}>– {errors.email}</span>}</label>
                <input
                  type="email"
                  className="input-field"
                  placeholder="you@email.com"
                  value={form.email}
                  onChange={e => update('email', e.target.value)}
                  style={errors.email ? { borderColor: 'var(--red)' } : {}}
                />
              </div>
              {mode === 'register' && (
                <div className="input-group" style={{ marginBottom: 16 }}>
                  <label>Mobile Number {errors.phone && <span style={{ color: 'var(--red)', fontWeight: 400, textTransform: 'none' }}>– {errors.phone}</span>}</label>
                  <input
                    className="input-field"
                    placeholder="10-digit number"
                    value={form.phone}
                    maxLength={10}
                    onChange={e => update('phone', e.target.value.replace(/\D/, ''))}
                    style={errors.phone ? { borderColor: 'var(--red)' } : {}}
                  />
                </div>
              )}
              <div className="input-group" style={{ marginBottom: 24 }}>
                <label>Password {errors.password && <span style={{ color: 'var(--red)', fontWeight: 400, textTransform: 'none' }}>– {errors.password}</span>}</label>
                <input
                  type="password"
                  className="input-field"
                  placeholder={mode === 'login' ? 'Your password' : 'Min 6 characters'}
                  value={form.password}
                  onChange={e => update('password', e.target.value)}
                  style={errors.password ? { borderColor: 'var(--red)' } : {}}
                />
              </div>

              {mode === 'login' && (
                <div style={{ textAlign: 'right', marginTop: -16, marginBottom: 20 }}>
                  <button className="btn-ghost" style={{ fontSize: 13, color: 'var(--saffron)', padding: '4px 0' }}>
                    Forgot Password?
                  </button>
                </div>
              )}

              <button className="btn-primary" onClick={handleSubmit} disabled={loading} style={{ width: '100%', padding: 14, fontSize: 15 }}>
                {loading
                  ? <span style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}><span className="spinner" /> {mode === 'login' ? 'Signing in...' : 'Creating account...'}</span>
                  : mode === 'login' ? 'Sign In' : 'Create Account'}
              </button>

              {mode === 'login' && (
                <p style={{ textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 12 }}>
                  Demo: any valid email + password works
                </p>
              )}
            </div>
          )}

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.1)' }} />
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>OR CONTINUE WITH</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.1)' }} />
          </div>

          {/* Social login */}
          <div style={{ display: 'flex', gap: 10 }}>
            {[
              { icon: '🇬', label: 'Google' },
              { icon: 'f', label: 'Facebook' },
              { icon: '📱', label: 'DigiLocker' },
            ].map(s => (
              <button
                key={s.label}
                className="btn-secondary"
                style={{ flex: 1, padding: '10px 4px', fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                onClick={() => {
                  setUser({ name: `${s.label} User`, email: `user@${s.label.toLowerCase()}.com`, phone: '' });
                  navigate('home');
                }}
              >
                <span>{s.icon}</span> {s.label}
              </button>
            ))}
          </div>
        </Card>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
          By signing in, you agree to our{' '}
          <span style={{ color: 'var(--saffron)', cursor: 'pointer' }}>Terms of Service</span>
          {' '}and{' '}
          <span style={{ color: 'var(--saffron)', cursor: 'pointer' }}>Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}