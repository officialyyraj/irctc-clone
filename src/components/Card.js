import React from 'react';

export default function Card({ children, style = {}, hover = true, padding = '24px', onClick }) {
  return (
    <div
      onClick={onClick}
      className="glass-card"
      style={{
        padding,
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ── Stat Card ──────────────────────────────────────────────────────
export function StatCard({ icon, label, value, accent = false }) {
  return (
    <Card padding="20px" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{
        width: 48, height: 48, borderRadius: 12,
        background: accent ? 'linear-gradient(135deg, var(--saffron), #ff4500)' : 'rgba(255,255,255,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        boxShadow: accent ? '0 4px 15px rgba(255,107,0,0.3)' : 'none',
      }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'Rajdhani, sans-serif', lineHeight: 1.2 }}>{value}</div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 2 }}>{label}</div>
      </div>
    </Card>
  );
}

// ── Train Card ─────────────────────────────────────────────────────
export function TrainCard({ train, onSelect }) {
  const classColors = {
    '1A': '#ffd600', '2A': '#00c853', '3A': '#2979ff', 'SL': '#ff6b00', 'CC': '#e040fb',
  };

  return (
    <Card
      padding="0"
      style={{ overflow: 'hidden' }}
    >
      {/* Header */}
      <div style={{
        padding: '18px 24px',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 18, fontWeight: 700 }}>{train.name}</div>
          <div style={{ fontSize: 12, color: 'var(--saffron)', fontFamily: 'JetBrains Mono, monospace', marginTop: 2 }}>
            #{train.number}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          {train.days.map(d => (
            <span key={d} style={{
              padding: '3px 8px', borderRadius: 4,
              background: 'rgba(255,255,255,0.08)',
              fontSize: 11, fontWeight: 600, letterSpacing: '0.05em',
              fontFamily: 'Rajdhani, sans-serif',
            }}>{d}</span>
          ))}
        </div>
      </div>

      {/* Journey info */}
      <div style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
        {/* Departure */}
        <div style={{ textAlign: 'center', minWidth: 80 }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22, fontWeight: 500 }}>{train.departure}</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>{train.from}</div>
        </div>

        {/* Duration line */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <div style={{ fontSize: 12, color: 'var(--saffron)', fontWeight: 600, fontFamily: 'Rajdhani, sans-serif' }}>
            {train.duration}
          </div>
          <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--saffron)', flexShrink: 0 }} />
            <div style={{ flex: 1, height: 1.5, background: 'linear-gradient(90deg, var(--saffron), rgba(255,255,255,0.3))' }} />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--saffron)">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{train.stops} stops</div>
        </div>

        {/* Arrival */}
        <div style={{ textAlign: 'center', minWidth: 80 }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22, fontWeight: 500 }}>{train.arrival}</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>{train.to}</div>
        </div>
      </div>

      {/* Classes */}
      <div style={{
        padding: '0 24px 20px',
        display: 'flex', gap: 10, flexWrap: 'wrap',
      }}>
        {train.classes.map(cls => (
          <button
            key={cls.type}
            onClick={() => onSelect(train, cls.type)}
            style={{
              flex: 1, minWidth: 90,
              background: 'rgba(255,255,255,0.05)',
              border: `1.5px solid rgba(255,255,255,0.12)`,
              borderRadius: 10, padding: '10px 8px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              textAlign: 'center',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = classColors[cls.type] || 'var(--saffron)';
              e.currentTarget.style.background = `${classColors[cls.type] || 'var(--saffron)'}18`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
            }}
          >
            <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 15, fontWeight: 700, color: classColors[cls.type] || 'white' }}>
              {cls.type}
            </div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 500, marginTop: 4 }}>
              ₹{cls.price}
            </div>
            <div style={{ marginTop: 6 }}>
              <span className={`badge badge-${cls.availability === 'AVL' ? 'available' : cls.availability === 'RAC' ? 'rac' : 'waitlist'}`}
                style={{ fontSize: 10, padding: '2px 6px' }}>
                {cls.availability === 'AVL' ? `${cls.seats} avl` : cls.availability}
              </span>
            </div>
          </button>
        ))}
      </div>
    </Card>
  );
}