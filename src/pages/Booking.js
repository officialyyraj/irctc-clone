import React, { useState } from 'react';
import { useApp } from '../App';
import Card from '../components/Card';

const BERTH_PREFS = ['No Preference', 'Lower', 'Middle', 'Upper', 'Side Lower', 'Side Upper'];
const ID_TYPES = ['Aadhaar Card', 'PAN Card', 'Voter ID', 'Passport', 'Driving License'];

const CLASS_LABELS = {
  '1A': 'First AC (1A)', '2A': 'Second AC (2A)', '3A': 'Third AC (3A)',
  'SL': 'Sleeper (SL)', 'CC': 'Chair Car (CC)', '2S': 'Second Sitting (2S)',
};

const TATKAL_CHARGES = { '1A': 400, '2A': 300, '3A': 200, 'SL': 100, 'CC': 75, '2S': 10 };

function passengerDefaults() {
  return { name: '', age: '', gender: 'M', berthPref: 'No Preference', idType: 'Aadhaar Card', idNumber: '' };
}

export default function Booking() {
  const { navigate, selectedTrain, selectedClass, searchParams, setBookedTicket, user } = useApp();
  const [passengers, setPassengers] = useState([passengerDefaults()]);
  const [contactEmail, setContactEmail] = useState(user?.email || '');
  const [contactPhone, setContactPhone] = useState(user?.phone || '');
  const [errors, setErrors] = useState({});

  if (!selectedTrain) { navigate('home'); return null; }

  const clsData = selectedTrain.classes.find(c => c.type === selectedClass);
  const basePrice = clsData?.price || 0;
  const isTatkal = searchParams?.quota === 'TATKAL';
  const tatkalCharge = isTatkal ? (TATKAL_CHARGES[selectedClass] || 0) : 0;
  const pricePerPax = basePrice + tatkalCharge;
  const totalFare = pricePerPax * passengers.length;
  const gst = Math.round(totalFare * 0.05);
  const serviceFee = 25;
  const grandTotal = totalFare + gst + serviceFee;

  const updatePassenger = (idx, field, value) => {
    setPassengers(prev => prev.map((p, i) => i === idx ? { ...p, [field]: value } : p));
    setErrors(prev => { const e = { ...prev }; delete e[`${idx}_${field}`]; return e; });
  };

  const addPassenger = () => {
    if (passengers.length >= 6) return;
    setPassengers(prev => [...prev, passengerDefaults()]);
  };

  const removePassenger = (idx) => {
    if (passengers.length === 1) return;
    setPassengers(prev => prev.filter((_, i) => i !== idx));
  };

  const validate = () => {
    const e = {};
    passengers.forEach((p, i) => {
      if (!p.name.trim()) e[`${i}_name`] = 'Required';
      if (!p.age || p.age < 1 || p.age > 120) e[`${i}_age`] = 'Valid age required';
      if (!p.idNumber.trim()) e[`${i}_idNumber`] = 'Required';
    });
    if (!contactEmail.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e['email'] = 'Valid email required';
    if (!contactPhone.match(/^\d{10}$/)) e['phone'] = '10-digit number required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleProceed = () => {
    if (!validate()) return;
    setBookedTicket({
      pnr: Math.floor(Math.random() * 9000000000 + 1000000000).toString(),
      train: selectedTrain,
      cls: selectedClass,
      passengers,
      date: searchParams?.date,
      totalFare: grandTotal,
      quota: searchParams?.quota,
      status: 'CONFIRMED',
      bookedAt: new Date().toISOString(),
    });
    navigate('payment');
  };

  return (
    <div className="page-container" style={{ paddingTop: 102 }}>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24, fontSize: 13 }}>
        <button className="btn-ghost" onClick={() => navigate('trains')} style={{ padding: '4px 8px', fontSize: 13 }}>← Trains</button>
        <span style={{ color: 'rgba(255,255,255,0.3)' }}>/</span>
        <span style={{ color: 'var(--saffron)', fontWeight: 600 }}>Passenger Details</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, alignItems: 'start' }}>
        {/* Left: Form */}
        <div>
          {/* Train summary */}
          <Card padding="20px" style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 20, fontWeight: 700 }}>{selectedTrain.name}</div>
                <div style={{ fontSize: 12, color: 'var(--saffron)', fontFamily: 'JetBrains Mono, monospace' }}>#{selectedTrain.number}</div>
              </div>
              <span className="badge badge-available">{CLASS_LABELS[selectedClass] || selectedClass}</span>
            </div>
            <div className="divider" />
            <div style={{ display: 'flex', gap: 32 }}>
              <div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22 }}>{selectedTrain.departure}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{selectedTrain.from}</div>
              </div>
              <div style={{ alignSelf: 'center', flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{selectedTrain.duration}</div>
                <div style={{ height: 1, background: 'rgba(255,255,255,0.15)', margin: '6px 0' }} />
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{selectedTrain.stops} stops</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22 }}>{selectedTrain.arrival}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{selectedTrain.to}</div>
              </div>
            </div>
            <div style={{ marginTop: 12, fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
              📅 {new Date(searchParams?.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
              {isTatkal && <span style={{ marginLeft: 12, color: '#ffd600', fontWeight: 600 }}>⚡ TATKAL</span>}
            </div>
          </Card>

          {/* Passenger forms */}
          <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 22, fontWeight: 700 }}>Passenger Details</h2>
            <button
              className="btn-secondary"
              onClick={addPassenger}
              disabled={passengers.length >= 6}
              style={{ padding: '8px 18px', fontSize: 13, opacity: passengers.length >= 6 ? 0.5 : 1 }}
            >
              + Add Passenger
            </button>
          </div>

          {passengers.map((p, i) => (
            <Card key={i} padding="22px" style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--saffron), #ff4500)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: 15,
                  }}>{i + 1}</div>
                  <span style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 17, fontWeight: 600 }}>
                    Passenger {i + 1}
                  </span>
                </div>
                {passengers.length > 1 && (
                  <button onClick={() => removePassenger(i)} className="btn-ghost" style={{ fontSize: 12, color: 'rgba(255,61,61,0.7)', padding: '4px 10px' }}>
                    Remove
                  </button>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 100px', gap: 12, marginBottom: 12 }}>
                <div className="input-group">
                  <label>Full Name {errors[`${i}_name`] && <span style={{ color: 'var(--red)', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>– {errors[`${i}_name`]}</span>}</label>
                  <input
                    className="input-field"
                    placeholder="As on ID card"
                    value={p.name}
                    onChange={e => updatePassenger(i, 'name', e.target.value)}
                    style={errors[`${i}_name`] ? { borderColor: 'var(--red)' } : {}}
                  />
                </div>
                <div className="input-group">
                  <label>Age {errors[`${i}_age`] && <span style={{ color: 'var(--red)', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>!</span>}</label>
                  <input
                    type="number"
                    className="input-field"
                    placeholder="Age"
                    value={p.age}
                    min="1" max="120"
                    onChange={e => updatePassenger(i, 'age', e.target.value)}
                    style={errors[`${i}_age`] ? { borderColor: 'var(--red)' } : {}}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 12 }}>
                <div className="input-group">
                  <label>Gender</label>
                  <select className="input-field" value={p.gender} onChange={e => updatePassenger(i, 'gender', e.target.value)}>
                    <option value="M">Male</option>
                    <option value="F">Female</option>
                    <option value="T">Transgender</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>Berth Preference</label>
                  <select className="input-field" value={p.berthPref} onChange={e => updatePassenger(i, 'berthPref', e.target.value)}>
                    {BERTH_PREFS.map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
                <div className="input-group">
                  <label>ID Type</label>
                  <select className="input-field" value={p.idType} onChange={e => updatePassenger(i, 'idType', e.target.value)}>
                    {ID_TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div className="input-group">
                <label>ID Number {errors[`${i}_idNumber`] && <span style={{ color: 'var(--red)', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>– {errors[`${i}_idNumber`]}</span>}</label>
                <input
                  className="input-field"
                  placeholder={`Enter ${p.idType} number`}
                  value={p.idNumber}
                  onChange={e => updatePassenger(i, 'idNumber', e.target.value)}
                  style={errors[`${i}_idNumber`] ? { borderColor: 'var(--red)' } : {}}
                />
              </div>
            </Card>
          ))}

          {/* Contact */}
          <Card padding="22px">
            <h3 style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 18, fontWeight: 700, marginBottom: 18 }}>Contact Information</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="input-group">
                <label>Email {errors.email && <span style={{ color: 'var(--red)', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>– {errors.email}</span>}</label>
                <input
                  type="email"
                  className="input-field"
                  placeholder="ticket@email.com"
                  value={contactEmail}
                  onChange={e => setContactEmail(e.target.value)}
                  style={errors.email ? { borderColor: 'var(--red)' } : {}}
                />
              </div>
              <div className="input-group">
                <label>Mobile {errors.phone && <span style={{ color: 'var(--red)', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>– {errors.phone}</span>}</label>
                <input
                  type="tel"
                  className="input-field"
                  placeholder="10-digit number"
                  value={contactPhone}
                  maxLength={10}
                  onChange={e => setContactPhone(e.target.value.replace(/\D/, ''))}
                  style={errors.phone ? { borderColor: 'var(--red)' } : {}}
                />
              </div>
            </div>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 12 }}>
              📱 Ticket will be sent via SMS and email. OTP for boarding will be sent 30 mins before departure.
            </p>
          </Card>
        </div>

        {/* Right: Fare summary */}
        <div style={{ position: 'sticky', top: 90 }}>
          <Card padding="24px">
            <h3 style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Fare Summary</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>
                <span>Base fare × {passengers.length}</span>
                <span>₹{totalFare.toLocaleString('en-IN')}</span>
              </div>
              {isTatkal && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#ffd600' }}>
                  <span>⚡ Tatkal charges</span>
                  <span>₹{(tatkalCharge * passengers.length).toLocaleString('en-IN')}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>
                <span>GST (5%)</span>
                <span>₹{gst.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>
                <span>Service fee</span>
                <span>₹{serviceFee}</span>
              </div>

              <div className="divider" style={{ margin: '4px 0' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 18, fontWeight: 700 }}>Total Amount</span>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 24, fontWeight: 700, color: 'var(--saffron)' }}>
                  ₹{grandTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="divider" />

            {/* Availability badge */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, fontSize: 13 }}>
              <span style={{ color: 'rgba(255,255,255,0.6)' }}>Availability</span>
              <span className={`badge badge-${clsData?.availability === 'AVL' ? 'available' : clsData?.availability === 'RAC' ? 'rac' : 'waitlist'}`}>
                {clsData?.availability === 'AVL' ? `${clsData.seats} seats avl` : clsData?.availability}
              </span>
            </div>

            <button className="btn-primary" onClick={handleProceed} style={{ width: '100%', padding: 15, fontSize: 15 }}>
              Proceed to Payment →
            </button>

            <p style={{ textAlign: 'center', fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 12 }}>
              🔒 256-bit SSL encrypted payment
            </p>
          </Card>

          {/* Cancellation policy */}
          <Card padding="18px" style={{ marginTop: 16 }}>
            <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 15, fontWeight: 700, marginBottom: 12, color: 'rgba(255,255,255,0.8)' }}>
              Cancellation Policy
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { time: 'Before 48 hrs', refund: '90%' },
                { time: '24–48 hrs', refund: '75%' },
                { time: '4–24 hrs', refund: '50%' },
                { time: 'Under 4 hrs', refund: '0%' },
              ].map(r => (
                <div key={r.time} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>
                  <span>{r.time}</span>
                  <span style={{ fontWeight: 600, color: r.refund === '90%' ? 'var(--green)' : r.refund === '0%' ? 'var(--red)' : 'rgba(255,255,255,0.7)' }}>{r.refund} refund</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}