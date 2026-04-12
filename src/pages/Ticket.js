import React, { useRef } from 'react';
import { useApp } from '../App';
import Card from '../components/Card';

const CLASS_FULL = {
  '1A': 'First AC', '2A': 'Second AC', '3A': 'Third AC',
  'SL': 'Sleeper Class', 'CC': 'Chair Car', '2S': 'Second Sitting',
};

export default function Ticket() {
  const { bookedTicket, navigate } = useApp();
  const ticketRef = useRef(null);

  if (!bookedTicket) { navigate('home'); return null; }

  const { pnr, train, cls, passengers, date, totalFare, quota, status, bookedAt } = bookedTicket;

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="page-container" style={{ paddingTop: 102 }}>
      {/* Success banner */}
      <div style={{
        textAlign: 'center', marginBottom: 40,
        animation: 'fadeInUp 0.5s ease',
      }}>
        <div style={{
          width: 72, height: 72, borderRadius: '50%', margin: '0 auto 20px',
          background: 'linear-gradient(135deg, var(--green), var(--green-dark))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 0 12px rgba(0,200,83,0.12)',
          animation: 'pulse-glow 2s ease 3',
        }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5"/>
          </svg>
        </div>
        <h1 style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 36, fontWeight: 700, marginBottom: 8 }}>
          Booking <span style={{ color: 'var(--green)' }}>Confirmed!</span>
        </h1>
        <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }}>
          Your ticket has been booked successfully. PNR: <span style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--saffron)', fontWeight: 600 }}>{pnr}</span>
        </p>
      </div>

      <div style={{ maxWidth: 720, margin: '0 auto' }} ref={ticketRef}>
        {/* Main ticket */}
        <Card padding="0" style={{
          overflow: 'hidden',
          borderColor: 'rgba(255,107,0,0.3)',
          marginBottom: 20,
          animation: 'fadeInUp 0.5s ease 0.1s both',
        }}>
          {/* Ticket header */}
          <div style={{
            background: 'linear-gradient(135deg, var(--navy-light), var(--navy-mid))',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            padding: '24px 28px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <div>
              <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 22, fontWeight: 700 }}>Rail<span style={{ color: 'var(--saffron)' }}>Connect</span></div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', marginTop: 2 }}>E-TICKET · GOVERNMENT OF INDIA</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', marginBottom: 4 }}>PNR NUMBER</div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22, fontWeight: 700, color: 'var(--saffron)', letterSpacing: '0.1em' }}>{pnr}</div>
            </div>
          </div>

          {/* Train info */}
          <div style={{ padding: '24px 28px', borderBottom: '1px dashed rgba(255,255,255,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div>
                <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 20, fontWeight: 700 }}>{train.name}</div>
                <div style={{ fontSize: 13, color: 'var(--saffron)', fontFamily: 'JetBrains Mono, monospace' }}>#{train.number}</div>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span className="badge badge-available" style={{ fontSize: 12 }}>{status}</span>
                {quota === 'TATKAL' && <span className="badge badge-limited">⚡ TATKAL</span>}
              </div>
            </div>

            {/* Journey timeline */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 28, fontWeight: 600 }}>{train.departure}</div>
                <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 16, fontWeight: 700, marginTop: 4 }}>{train.from}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>
                  {new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </div>
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ textAlign: 'center', fontSize: 13, color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}>{train.duration}</div>
                <div style={{ position: 'relative', height: 2, background: 'rgba(255,255,255,0.15)' }}>
                  <div style={{ position: 'absolute', left: 0, top: -3, width: 8, height: 8, borderRadius: '50%', background: 'var(--saffron)' }} />
                  <div style={{ position: 'absolute', right: 0, top: -3, width: 8, height: 8, borderRadius: '50%', background: 'var(--green)' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, var(--saffron), var(--green))' }} />
                </div>
                <div style={{ textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 6 }}>{train.stops} stops</div>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 28, fontWeight: 600 }}>{train.arrival}</div>
                <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 16, fontWeight: 700, marginTop: 4 }}>{train.to}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>
                  {new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </div>
              </div>
            </div>
          </div>

          {/* Passenger table */}
          <div style={{ padding: '20px 28px', borderBottom: '1px dashed rgba(255,255,255,0.1)' }}>
            <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 16, fontWeight: 700, marginBottom: 14, color: 'rgba(255,255,255,0.7)' }}>
              PASSENGERS
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['#', 'Name', 'Age', 'Gender', 'Berth Pref', 'Status'].map(h => (
                    <th key={h} style={{ textAlign: 'left', fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', paddingBottom: 10, textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {passengers.map((p, i) => (
                  <tr key={i}>
                    <td style={{ padding: '8px 0', fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>{i + 1}</td>
                    <td style={{ padding: '8px 8px 8px 0', fontWeight: 600, fontSize: 14 }}>{p.name}</td>
                    <td style={{ padding: '8px 8px 8px 0', fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>{p.age}</td>
                    <td style={{ padding: '8px 8px 8px 0', fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>{p.gender === 'M' ? 'Male' : p.gender === 'F' ? 'Female' : 'Transgender'}</td>
                    <td style={{ padding: '8px 8px 8px 0', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{p.berthPref}</td>
                    <td style={{ padding: '8px 0' }}><span className="badge badge-available" style={{ fontSize: 11 }}>CNF</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Fare + Class row */}
          <div style={{ padding: '20px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ display: 'flex', gap: 32 }}>
              <div>
                <div style={{ fontSize: 11, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: 4 }}>Class</div>
                <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 16, fontWeight: 700 }}>{CLASS_FULL[cls] || cls} ({cls})</div>
              </div>
              <div>
                <div style={{ fontSize: 11, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: 4 }}>Quota</div>
                <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 16, fontWeight: 700 }}>{quota}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: 4 }}>Booked</div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14 }}>
                  {new Date(bookedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 11, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: 4 }}>Total Fare</div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 28, fontWeight: 700, color: 'var(--saffron)' }}>
                ₹{totalFare.toLocaleString('en-IN')}
              </div>
            </div>
          </div>
        </Card>

        {/* Important info */}
        <Card padding="20px" style={{ marginBottom: 20, animation: 'fadeInUp 0.5s ease 0.2s both' }}>
          <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 15, fontWeight: 700, marginBottom: 12, color: 'rgba(255,255,255,0.7)' }}>
            📋 IMPORTANT INSTRUCTIONS
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
            {[
              'Passengers must carry original ID proof mentioned during booking.',
              'E-ticket is valid along with a valid ID card.',
              'Please arrive at the platform at least 30 minutes before departure.',
              'Smoking is strictly prohibited in train coaches. Fine: ₹200.',
              'An OTP-based boarding system is active. Carry your phone.',
            ].map((item, i) => (
              <li key={i} style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', display: 'flex', gap: 8 }}>
                <span style={{ color: 'var(--saffron)', flexShrink: 0 }}>•</span> {item}
              </li>
            ))}
          </ul>
        </Card>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', animation: 'fadeInUp 0.5s ease 0.3s both' }}>
          <button className="btn-primary" onClick={handleDownload} style={{ padding: '12px 28px' }}>
            📥 Download Ticket
          </button>
          <button className="btn-secondary" onClick={() => navigate('history')} style={{ padding: '12px 28px' }}>
            📋 My Bookings
          </button>
          <button className="btn-secondary" onClick={() => navigate('home')} style={{ padding: '12px 28px' }}>
            🏠 Home
          </button>
        </div>
      </div>
    </div>
  );
}