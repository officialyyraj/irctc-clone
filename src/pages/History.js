import React, { useState, useEffect } from 'react';
import { useApp } from '../App';
import Card from '../components/Card';

const MOCK_HISTORY = [
  {
    pnr: '4512345678',
    train: { name: 'Rajdhani Express', number: '12951', from: 'NDLS', to: 'MMCT', departure: '16:55', arrival: '08:35' },
    cls: '2A', passengers: [{ name: 'Rahul Sharma', age: '32', gender: 'M' }],
    date: '2025-03-15', totalFare: 2180, status: 'COMPLETED', bookedAt: '2025-03-10T09:23:00Z',
  },
  {
    pnr: '8723456789',
    train: { name: 'Shatabdi Express', number: '12001', from: 'SBC', to: 'MAS', departure: '06:00', arrival: '11:00' },
    cls: 'CC', passengers: [{ name: 'Rahul Sharma', age: '32', gender: 'M' }, { name: 'Priya Sharma', age: '28', gender: 'F' }],
    date: '2025-02-20', totalFare: 1890, status: 'COMPLETED', bookedAt: '2025-02-14T14:50:00Z',
  },
  {
    pnr: '2134567890',
    train: { name: 'Vande Bharat Express', number: '22001', from: 'NDLS', to: 'JP', departure: '06:05', arrival: '10:35' },
    cls: 'CC', passengers: [{ name: 'Rahul Sharma', age: '32', gender: 'M' }],
    date: '2025-05-10', totalFare: 975, status: 'UPCOMING', bookedAt: '2025-04-01T11:00:00Z',
  },
];

const STATUS_STYLES = {
  CONFIRMED: { label: 'Confirmed', cls: 'badge-available' },
  UPCOMING: { label: 'Upcoming', cls: 'badge-limited' },
  COMPLETED: { label: 'Completed', cls: 'badge-rac' },
  CANCELLED: { label: 'Cancelled', cls: 'badge-waitlist' },
};

export default function History() {
  const { navigate, user, bookedTicket } = useApp();
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [pnrQuery, setPnrQuery] = useState('');

  useEffect(() => {
    // Merge localStorage bookings with mocks
    const stored = JSON.parse(localStorage.getItem('irctc_bookings') || '[]');
    const all = [...stored, ...(bookedTicket ? [bookedTicket] : []), ...MOCK_HISTORY];
    // De-duplicate by PNR
    const seen = new Set();
    const deduped = all.filter(b => { if (seen.has(b.pnr)) return false; seen.add(b.pnr); return true; });
    setBookings(deduped);
  }, [bookedTicket]);

  const filtered = bookings.filter(b => {
    if (filter !== 'ALL' && b.status !== filter) return false;
    if (pnrQuery && !b.pnr.includes(pnrQuery)) return false;
    return true;
  });

  const handleCancel = (pnr) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    setBookings(prev => prev.map(b => b.pnr === pnr ? { ...b, status: 'CANCELLED' } : b));
  };

  return (
    <div className="page-container" style={{ paddingTop: 102 }}>
      <h1 className="page-title">My Bookings</h1>
      <p className="page-subtitle">View and manage your train reservations</p>

      {/* Filters */}
      <div className="glass-card" style={{ padding: '16px 20px', marginBottom: 24, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {['ALL', 'UPCOMING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '7px 14px', borderRadius: 6, border: 'none',
                background: filter === f ? 'linear-gradient(135deg, var(--saffron), #ff4500)' : 'rgba(255,255,255,0.07)',
                color: filter === f ? 'white' : 'rgba(255,255,255,0.6)',
                fontSize: 13, fontWeight: filter === f ? 700 : 400,
                cursor: 'pointer', transition: 'all 0.2s',
                fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.04em',
              }}
            >{f}</button>
          ))}
        </div>
        <div className="input-group" style={{ marginLeft: 'auto', marginBottom: 0 }}>
          <input
            className="input-field"
            placeholder="Search by PNR..."
            value={pnrQuery}
            onChange={e => setPnrQuery(e.target.value)}
            style={{ padding: '9px 14px', fontSize: 13, minWidth: 200 }}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>🎟️</div>
          <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 24, fontWeight: 700, marginBottom: 8 }}>No bookings found</div>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, marginBottom: 24 }}>
            {pnrQuery ? 'No booking matches that PNR.' : "You haven't booked any tickets yet."}
          </p>
          <button className="btn-primary" onClick={() => navigate('home')}>Book a Ticket</button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {filtered.map((b, i) => {
            const statusStyle = STATUS_STYLES[b.status] || STATUS_STYLES.CONFIRMED;
            const isFuture = new Date(b.date) > new Date();
            return (
              <Card key={b.pnr} padding="0" style={{ overflow: 'hidden', animation: `fadeInUp 0.35s ease ${i * 0.05}s both` }}>
                {/* Header strip */}
                <div style={{
                  padding: '14px 24px',
                  background: b.status === 'CANCELLED' ? 'rgba(255,61,61,0.06)' : b.status === 'UPCOMING' ? 'rgba(255,214,0,0.05)' : 'rgba(255,255,255,0.03)',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div>
                      <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 18, fontWeight: 700 }}>{b.train.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--saffron)', fontFamily: 'JetBrains Mono, monospace' }}>#{b.train.number}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span className={`badge ${statusStyle.cls}`}>{statusStyle.label}</span>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', fontFamily: 'JetBrains Mono, monospace' }}>PNR: {b.pnr}</div>
                  </div>
                </div>

                {/* Body */}
                <div style={{ padding: '18px 24px', display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
                  {/* Journey */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 240 }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 20, fontWeight: 500 }}>{b.train.departure}</div>
                      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{b.train.from}</div>
                    </div>
                    <div style={{ flex: 1, textAlign: 'center' }}>
                      <div style={{ height: 1.5, background: 'rgba(255,255,255,0.15)', position: 'relative' }}>
                        <div style={{ position: 'absolute', top: -3, left: 0, width: 7, height: 7, borderRadius: '50%', background: 'var(--saffron)' }} />
                        <div style={{ position: 'absolute', top: -3, right: 0, width: 7, height: 7, borderRadius: '50%', background: 'var(--green)' }} />
                      </div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 6 }}>
                        {new Date(b.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 20, fontWeight: 500 }}>{b.train.arrival}</div>
                      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{b.train.to}</div>
                    </div>
                  </div>

                  {/* Passengers */}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>PASSENGERS ({b.passengers.length})</div>
                    <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)' }}>
                      {b.passengers.map(p => p.name).join(', ') || 'N/A'}
                    </div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>
                      Class: <strong style={{ color: 'rgba(255,255,255,0.8)' }}>{b.cls}</strong>
                    </div>
                  </div>

                  {/* Fare */}
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22, fontWeight: 700, color: 'var(--saffron)' }}>
                      ₹{b.totalFare.toLocaleString('en-IN')}
                    </div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>Total Paid</div>
                  </div>
                </div>

                {/* Actions */}
                <div style={{ padding: '12px 24px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 10 }}>
                  <button
                    className="btn-secondary"
                    style={{ padding: '8px 16px', fontSize: 13 }}
                    onClick={() => window.print()}
                  >
                    📥 Download
                  </button>
                  {isFuture && b.status !== 'CANCELLED' && (
                    <button
                      className="btn-ghost"
                      style={{ padding: '8px 16px', fontSize: 13, color: 'rgba(255,61,61,0.7)' }}
                      onClick={() => handleCancel(b.pnr)}
                    >
                      ✕ Cancel
                    </button>
                  )}
                  <div style={{ marginLeft: 'auto', fontSize: 12, color: 'rgba(255,255,255,0.35)', alignSelf: 'center' }}>
                    Booked: {new Date(b.bookedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}