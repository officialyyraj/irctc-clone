import React, { useState, useEffect } from 'react';
import { useApp } from '../App';
import { TrainCard } from '../components/Card';

// ── Mock train data generator ─────────────────────────────────────
function generateTrains(from, to) {
  const trainNames = [
    'Rajdhani Express', 'Shatabdi Express', 'Duronto Express', 'Vande Bharat Express',
    'Garib Rath Express', 'Jan Shatabdi', 'Humsafar Express', 'Tejas Express',
    'Sampark Kranti', 'Double Decker Express', 'Intercity Express', 'Mail Express',
  ];
  const numbers = ['12001', '12002', '12301', '12302', '22001', '22002', '12951', '12952', '14001', '14002', '12043', '12044'];
  const days = [
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    ['Mon', 'Wed', 'Fri', 'Sun'],
    ['Tue', 'Thu', 'Sat'],
    ['Daily'],
  ];
  const departureTimes = ['05:30', '06:00', '06:45', '08:20', '09:15', '11:00', '13:30', '15:45', '18:00', '20:30', '22:00', '23:45'];
  const durations = ['4h 30m', '5h 15m', '6h 00m', '7h 45m', '8h 30m', '10h 15m', '12h 00m', '14h 30m', '16h 45m', '18h 00m'];
  const classOptions = [
    [
      { type: '1A', price: 3200, availability: 'AVL', seats: 8 },
      { type: '2A', price: 1850, availability: 'AVL', seats: 24 },
      { type: '3A', price: 1200, availability: 'AVL', seats: 56 },
      { type: 'SL', price: 480, availability: 'WL', seats: 0 },
    ],
    [
      { type: '2A', price: 1620, availability: 'AVL', seats: 12 },
      { type: '3A', price: 1050, availability: 'AVL', seats: 44 },
      { type: 'SL', price: 385, availability: 'RAC', seats: 0 },
    ],
    [
      { type: 'CC', price: 850, availability: 'AVL', seats: 88 },
      { type: 'EC', price: 1550, availability: 'AVL', seats: 16 },
    ],
    [
      { type: '3A', price: 1100, availability: 'AVL', seats: 72 },
      { type: 'SL', price: 420, availability: 'AVL', seats: 142 },
      { type: '2S', price: 185, availability: 'AVL', seats: 320 },
    ],
  ];

  return Array.from({ length: 8 }, (_, i) => {
    const depTime = departureTimes[i % departureTimes.length];
    const dur = durations[Math.floor(i / 1.5) % durations.length];
    const [depH, depM] = depTime.split(':').map(Number);
    const [durH, durM] = dur.match(/\d+/g).map(Number);
    const totalMin = depH * 60 + depM + durH * 60 + (durM || 0);
    const arrH = Math.floor(totalMin / 60) % 24;
    const arrM = totalMin % 60;
    const arrTime = `${String(arrH).padStart(2, '0')}:${String(arrM).padStart(2, '0')}`;
    const fromCode = from.match(/\(([^)]+)\)/)?.[1] || from.slice(0, 3).toUpperCase();
    const toCode = to.match(/\(([^)]+)\)/)?.[1] || to.slice(0, 3).toUpperCase();

    return {
      id: i + 1,
      name: trainNames[i % trainNames.length],
      number: numbers[i % numbers.length],
      from: fromCode,
      to: toCode,
      departure: depTime,
      arrival: arrTime,
      duration: dur,
      stops: 2 + (i % 8),
      days: days[i % days.length],
      classes: classOptions[i % classOptions.length],
      distance: 400 + i * 150,
    };
  });
}

const SORT_OPTIONS = ['Departure', 'Arrival', 'Duration', 'Price'];
const FILTER_CLASSES = ['ALL', '1A', '2A', '3A', 'SL', 'CC', '2S'];

export default function Trains() {
  const { searchParams, navigate, setSelectedTrain, setSelectedClass, user } = useApp();
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('Departure');
  const [filterClass, setFilterClass] = useState('ALL');
  const [filterAvail, setFilterAvail] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const data = generateTrains(searchParams?.from || 'NDLS', searchParams?.to || 'MMCT');
      setTrains(data);
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [searchParams]);

  const handleSelect = (train, cls) => {
    if (!user) { navigate('login'); return; }
    setSelectedTrain(train);
    setSelectedClass(cls);
    navigate('booking');
  };

  const filteredTrains = trains
    .filter(t => {
      if (filterClass !== 'ALL' && !t.classes.find(c => c.type === filterClass)) return false;
      if (filterAvail && !t.classes.some(c => c.availability === 'AVL')) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'Departure') return a.departure.localeCompare(b.departure);
      if (sortBy === 'Arrival') return a.arrival.localeCompare(b.arrival);
      if (sortBy === 'Duration') {
        const getDur = t => { const [h, m] = t.duration.match(/\d+/g); return h * 60 + (Number(m) || 0); };
        return getDur(a) - getDur(b);
      }
      if (sortBy === 'Price') {
        const minPrice = t => Math.min(...t.classes.map(c => c.price));
        return minPrice(a) - minPrice(b);
      }
      return 0;
    });

  return (
    <div className="page-container" style={{ paddingTop: 102 }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <button className="btn-ghost" onClick={() => navigate('home')} style={{ padding: '6px 10px', fontSize: 13 }}>
            ← Back
          </button>
          <h1 className="page-title" style={{ marginBottom: 0 }}>
            {searchParams?.from?.split('(')[0].trim()} →{' '}
            <span style={{ color: 'var(--saffron)' }}>{searchParams?.to?.split('(')[0].trim()}</span>
          </h1>
        </div>
        <p className="page-subtitle">
          {new Date(searchParams?.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          {' · '}{searchParams?.quota}{' '}· {searchParams?.trainClass === 'ALL' ? 'All Classes' : searchParams?.trainClass}
        </p>
      </div>

      {/* Filters row */}
      <div className="glass-card" style={{ padding: '16px 20px', marginBottom: 20, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', fontFamily: 'Rajdhani, sans-serif' }}>Sort:</span>
          {SORT_OPTIONS.map(s => (
            <button
              key={s}
              onClick={() => setSortBy(s)}
              style={{
                padding: '6px 14px', borderRadius: 6, border: 'none',
                background: sortBy === s ? 'var(--saffron)' : 'rgba(255,255,255,0.07)',
                color: sortBy === s ? 'white' : 'rgba(255,255,255,0.6)',
                fontSize: 13, fontWeight: sortBy === s ? 600 : 400, cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >{s}</button>
          ))}
        </div>
        <div style={{ width: 1, height: 24, background: 'rgba(255,255,255,0.12)' }} />
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', fontFamily: 'Rajdhani, sans-serif' }}>Class:</span>
          {FILTER_CLASSES.map(c => (
            <button
              key={c}
              onClick={() => setFilterClass(c)}
              style={{
                padding: '6px 12px', borderRadius: 6, border: 'none',
                background: filterClass === c ? 'rgba(255,107,0,0.2)' : 'rgba(255,255,255,0.07)',
                color: filterClass === c ? 'var(--saffron)' : 'rgba(255,255,255,0.6)',
                fontSize: 13, fontWeight: filterClass === c ? 600 : 400, cursor: 'pointer',
                transition: 'all 0.2s', border: filterClass === c ? '1px solid rgba(255,107,0,0.4)' : '1px solid transparent',
              }}
            >{c}</button>
          ))}
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>
            <input
              type="checkbox"
              checked={filterAvail}
              onChange={e => setFilterAvail(e.target.checked)}
              style={{ accentColor: 'var(--saffron)' }}
            />
            Available only
          </label>
        </div>
      </div>

      {/* Results count */}
      {!loading && (
        <div style={{ marginBottom: 16, fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>
          Showing <strong style={{ color: 'white' }}>{filteredTrains.length}</strong> trains
          {!user && <span style={{ marginLeft: 12, color: 'var(--saffron)' }}>⚡ Login to book tickets</span>}
        </div>
      )}

      {/* Loading state */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <div className="spinner" style={{ width: 40, height: 40, borderWidth: 3, margin: '0 auto 20px' }} />
          <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 18, fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>
            Searching trains...
          </div>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', marginTop: 8 }}>
            Checking live availability
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {filteredTrains.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 20px' }}>
              <div style={{ fontSize: 60, marginBottom: 16 }}>🚂</div>
              <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 22, fontWeight: 700 }}>No trains found</div>
              <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', marginTop: 8 }}>Try adjusting your filters</div>
            </div>
          ) : (
            filteredTrains.map((train, i) => (
              <div key={train.id} style={{ animation: `fadeInUp 0.35s ease ${i * 0.06}s both` }}>
                <TrainCard train={train} onSelect={handleSelect} />
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}