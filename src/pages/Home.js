import React, { useState } from 'react';
import { useApp } from '../App';
import Card from '../components/Card';

const STATIONS = [
  'New Delhi (NDLS)', 'Mumbai Central (MMCT)', 'Chennai Central (MAS)',
  'Howrah (HWH)', 'Bangalore City (SBC)', 'Hyderabad (HYB)',
  'Ahmedabad (ADI)', 'Pune (PUNE)', 'Jaipur (JP)', 'Lucknow (LKO)',
  'Patna (PNBE)', 'Bhopal (BPL)', 'Chandigarh (CDG)', 'Surat (ST)',
  'Varanasi (BSB)', 'Agra Cantt (AGC)', 'Mysuru (MYS)', 'Kochi (ERS)',
];

const FEATURES = [
  { icon: '🚄', title: 'Live Train Status', desc: 'Real-time tracking for 13,000+ trains across India' },
  { icon: '🛡️', title: 'Secure Payments', desc: 'End-to-end encrypted transactions with 15+ payment methods' },
  { icon: '🎟️', title: 'Instant E-Tickets', desc: 'Download & share tickets instantly. No printing required' },
  { icon: '🔄', title: 'Easy Cancellation', desc: 'Hassle-free refunds processed within 24 hours' },
];

const POPULAR_ROUTES = [
  { from: 'New Delhi', to: 'Mumbai', price: '₹1,245', duration: '16h 35m' },
  { from: 'Bangalore', to: 'Chennai', price: '₹385', duration: '5h 50m' },
  { from: 'Howrah', to: 'New Delhi', price: '₹1,590', duration: '17h 05m' },
  { from: 'Mumbai', to: 'Pune', price: '₹185', duration: '3h 10m' },
  { from: 'Delhi', to: 'Jaipur', price: '₹315', duration: '4h 20m' },
  { from: 'Hyderabad', to: 'Bangalore', price: '₹565', duration: '10h 15m' },
];

export default function Home() {
  const { navigate, setSearchParams } = useApp();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [trainClass, setTrainClass] = useState('ALL');
  const [quota, setQuota] = useState('GENERAL');
  const [journey, setJourney] = useState('ONE_WAY');

  const today = new Date().toISOString().split('T')[0];

  const handleSearch = () => {
    if (!from || !to) { alert('Please select From and To stations'); return; }
    if (from === to) { alert('From and To stations cannot be same'); return; }
    setSearchParams({ from, to, date, trainClass, quota, journey });
    navigate('trains');
  };

  const handleSwap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  return (
    <div style={{ paddingTop: 70 }}>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <div style={{
        position: 'relative',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}>
        {/* Background */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(255,107,0,0.18) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 80% 80%, rgba(0,100,200,0.15) 0%, transparent 60%), var(--navy)',
        }} />
        {/* Grid pattern */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
        {/* Decorative rail lines */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, transparent, var(--saffron), transparent)', opacity: 0.5 }} />

        <div style={{ position: 'relative', width: '100%', maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>
          {/* Badge */}
          <div style={{ marginBottom: 24, animation: 'fadeInUp 0.5s ease' }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(255,107,0,0.12)',
              border: '1px solid rgba(255,107,0,0.3)',
              borderRadius: 20, padding: '6px 16px',
              fontSize: 13, color: 'var(--saffron)', fontWeight: 600,
              fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.06em',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--saffron)', display: 'inline-block', animation: 'pulse-glow 2s infinite' }} />
              INDIA'S FASTEST RAIL BOOKING PLATFORM
            </span>
          </div>

          <h1 style={{
            fontFamily: 'Rajdhani, sans-serif', fontSize: 'clamp(40px, 6vw, 80px)',
            fontWeight: 700, lineHeight: 1.05, marginBottom: 16,
            animation: 'fadeInUp 0.6s ease 0.1s both',
          }}>
            Journey Begins With<br />
            <span style={{ color: 'var(--saffron)' }}>One Click</span>
          </h1>

          <p style={{
            fontSize: 18, color: 'rgba(255,255,255,0.6)', maxWidth: 480, marginBottom: 48,
            lineHeight: 1.7, animation: 'fadeInUp 0.6s ease 0.2s both',
          }}>
            Book train tickets across 8,000+ stations. Live availability, instant confirmation, zero hassle.
          </p>

          {/* ── Search Box ─────────────────────────────────────── */}
          <div className="glass-card" style={{
            padding: 28, maxWidth: 800,
            animation: 'fadeInUp 0.6s ease 0.3s both',
            borderColor: 'rgba(255,107,0,0.2)',
          }}>
            {/* Journey type tabs */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
              {['ONE_WAY', 'ROUND_TRIP'].map(j => (
                <button
                  key={j}
                  onClick={() => setJourney(j)}
                  style={{
                    padding: '7px 18px', borderRadius: 8, border: 'none',
                    fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: 14,
                    letterSpacing: '0.06em', cursor: 'pointer',
                    background: journey === j ? 'linear-gradient(135deg, var(--saffron), #ff4500)' : 'rgba(255,255,255,0.06)',
                    color: journey === j ? 'white' : 'rgba(255,255,255,0.5)',
                    boxShadow: journey === j ? '0 4px 15px rgba(255,107,0,0.3)' : 'none',
                    transition: 'all 0.2s',
                  }}
                >
                  {j === 'ONE_WAY' ? '→ One Way' : '⇄ Round Trip'}
                </button>
              ))}
            </div>

            {/* Station inputs */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'flex-end' }}>
              <div className="input-group" style={{ flex: 1 }}>
                <label>From Station</label>
                <select className="input-field" value={from} onChange={e => setFrom(e.target.value)}>
                  <option value="">Select station</option>
                  {STATIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              {/* Swap button */}
              <button
                onClick={handleSwap}
                style={{
                  width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
                  background: 'rgba(255,107,0,0.12)',
                  border: '1.5px solid rgba(255,107,0,0.3)',
                  cursor: 'pointer', color: 'var(--saffron)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s', marginBottom: 0,
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,107,0,0.25)'; e.currentTarget.style.transform = 'rotate(180deg)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,107,0,0.12)'; e.currentTarget.style.transform = 'rotate(0deg)'; }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"/>
                </svg>
              </button>

              <div className="input-group" style={{ flex: 1 }}>
                <label>To Station</label>
                <select className="input-field" value={to} onChange={e => setTo(e.target.value)}>
                  <option value="">Select station</option>
                  {STATIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {/* Date, Class, Quota */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
              <div className="input-group" style={{ flex: 1 }}>
                <label>Date of Journey</label>
                <input
                  type="date"
                  className="input-field"
                  value={date}
                  min={today}
                  onChange={e => setDate(e.target.value)}
                  style={{ colorScheme: 'dark' }}
                />
              </div>
              <div className="input-group" style={{ flex: 1 }}>
                <label>Class</label>
                <select className="input-field" value={trainClass} onChange={e => setTrainClass(e.target.value)}>
                  <option value="ALL">All Classes</option>
                  <option value="1A">1A – First AC</option>
                  <option value="2A">2A – Second AC</option>
                  <option value="3A">3A – Third AC</option>
                  <option value="SL">SL – Sleeper</option>
                  <option value="CC">CC – Chair Car</option>
                  <option value="2S">2S – Second Sitting</option>
                </select>
              </div>
              <div className="input-group" style={{ flex: 1 }}>
                <label>Quota</label>
                <select className="input-field" value={quota} onChange={e => setQuota(e.target.value)}>
                  <option value="GENERAL">General</option>
                  <option value="TATKAL">Tatkal</option>
                  <option value="LADIES">Ladies</option>
                  <option value="SENIOR">Senior Citizen</option>
                </select>
              </div>
            </div>

            <button className="btn-primary" onClick={handleSearch} style={{ width: '100%', padding: 16, fontSize: 16 }}>
              Search Trains
            </button>
          </div>

          {/* Quick stats */}
          <div style={{
            display: 'flex', gap: 32, marginTop: 48,
            animation: 'fadeInUp 0.6s ease 0.4s both',
          }}>
            {[
              { value: '13,000+', label: 'Daily Trains' },
              { value: '8,000+', label: 'Stations' },
              { value: '2.3Cr+', label: 'Happy Travellers' },
              { value: '99.9%', label: 'Uptime' },
            ].map(s => (
              <div key={s.value}>
                <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 24, fontWeight: 700, color: 'var(--saffron)' }}>{s.value}</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Popular Routes ─────────────────────────────────────── */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>
        <div style={{ marginBottom: 32 }}>
          <h2 className="page-title">Popular Routes</h2>
          <p className="page-subtitle">Most booked routes this season</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {POPULAR_ROUTES.map((route, i) => (
            <Card
              key={i}
              padding="20px"
              onClick={() => {
                setFrom(route.from);
                setTo(route.to);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{ cursor: 'pointer', animation: `fadeInUp 0.4s ease ${i * 0.05}s both` }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 17, fontWeight: 700 }}>
                    {route.from} → {route.to}
                  </div>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>{route.duration}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 500, color: 'var(--saffron)' }}>{route.price}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>onwards</div>
                </div>
              </div>
              <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginBottom: 12 }} />
              <div style={{ fontSize: 13, color: 'var(--saffron)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                Check availability →
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ── Features ───────────────────────────────────────────── */}
      <section style={{ background: 'rgba(255,255,255,0.02)', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 className="page-title">Why RailConnect?</h2>
            <p className="page-subtitle">Everything you need, nothing you don't</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
            {FEATURES.map((f, i) => (
              <Card key={i} padding="28px" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 24px', textAlign: 'center', color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>
        <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 18, color: 'rgba(255,255,255,0.5)', marginBottom: 8 }}>
          Rail<span style={{ color: 'var(--saffron)' }}>Connect</span>
        </div>
        <p>© 2025 RailConnect. Ministry of Railways, Government of India.</p>
        <p style={{ marginTop: 4, fontSize: 11 }}>This is a demo/clone project. Not affiliated with IRCTC.</p>
      </footer>
    </div>
  );
}