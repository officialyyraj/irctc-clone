import React, { useState } from 'react';
import { useApp } from '../App';
import Card from '../components/Card';

const PAYMENT_METHODS = [
  { id: 'upi', icon: '📱', label: 'UPI', desc: 'GPay, PhonePe, Paytm, BHIM' },
  { id: 'card', icon: '💳', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay, Amex' },
  { id: 'netbanking', icon: '🏦', label: 'Net Banking', desc: 'All major banks supported' },
  { id: 'wallet', icon: '👛', label: 'Wallets', desc: 'Paytm, Mobikwik, Freecharge' },
  { id: 'emi', icon: '📅', label: 'EMI', desc: 'No-cost EMI on select cards' },
];

const UPI_APPS = ['GPay', 'PhonePe', 'Paytm', 'BHIM', 'Amazon Pay'];
const BANKS = ['SBI', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Bank', 'PNB', 'Bank of Baroda', 'Canara Bank'];

export default function Payment() {
  const { navigate, bookedTicket, setBookedTicket, user } = useApp();
  const [method, setMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [upiApp, setUpiApp] = useState('GPay');
  const [bank, setBank] = useState('SBI');
  const [cardNum, setCardNum] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState('select'); // select | otp | success

  if (!bookedTicket) { navigate('home'); return null; }

  const formatCard = (val) => val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExp = (val) => {
    const d = val.replace(/\D/g, '').slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  };

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setStep('otp');
    }, 2000);
  };

  const handleOtp = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setBookedTicket(prev => ({ ...prev, status: 'CONFIRMED', paymentMethod: method }));
      // Save to "history" in localStorage
      const existing = JSON.parse(localStorage.getItem('irctc_bookings') || '[]');
      existing.unshift({ ...bookedTicket, status: 'CONFIRMED', paymentMethod: method });
      localStorage.setItem('irctc_bookings', JSON.stringify(existing));
      navigate('ticket');
    }, 1500);
  };

  return (
    <div className="page-container" style={{ paddingTop: 102 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24, fontSize: 13 }}>
        <button className="btn-ghost" onClick={() => navigate('booking')} style={{ padding: '4px 8px', fontSize: 13 }}>← Back</button>
        <span style={{ color: 'rgba(255,255,255,0.3)' }}>/</span>
        <span style={{ color: 'var(--saffron)', fontWeight: 600 }}>Secure Payment</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24, alignItems: 'start' }}>
        {/* Left: Payment form */}
        <div>
          {step === 'otp' ? (
            /* OTP Step */
            <Card padding="36px" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>🔐</div>
              <h2 style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 26, fontWeight: 700, marginBottom: 8 }}>OTP Verification</h2>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, marginBottom: 32 }}>
                An OTP has been sent to your registered mobile number
              </p>
              <div className="input-group" style={{ maxWidth: 240, margin: '0 auto 28px' }}>
                <label>Enter OTP</label>
                <input
                  className="input-field"
                  placeholder="6-digit OTP"
                  maxLength={6}
                  style={{ textAlign: 'center', fontFamily: 'JetBrains Mono, monospace', fontSize: 22, letterSpacing: '0.3em' }}
                  defaultValue="123456"
                />
              </div>
              <button className="btn-primary" onClick={handleOtp} disabled={processing} style={{ minWidth: 200, padding: 15 }}>
                {processing ? <span className="spinner" /> : 'Verify & Pay'}
              </button>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 16 }}>
                Demo: OTP is pre-filled. Click to confirm.
              </p>
            </Card>
          ) : (
            <>
              {/* Payment method selection */}
              <h2 style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 24, fontWeight: 700, marginBottom: 20 }}>Choose Payment Method</h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
                {PAYMENT_METHODS.map(pm => (
                  <Card
                    key={pm.id}
                    padding="16px 20px"
                    onClick={() => setMethod(pm.id)}
                    style={{
                      cursor: 'pointer',
                      borderColor: method === pm.id ? 'rgba(255,107,0,0.5)' : undefined,
                      background: method === pm.id ? 'rgba(255,107,0,0.06)' : undefined,
                      display: 'flex', alignItems: 'center', gap: 14,
                    }}
                  >
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
                      {pm.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 16, fontWeight: 600 }}>{pm.label}</div>
                      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{pm.desc}</div>
                    </div>
                    <div style={{
                      width: 20, height: 20, borderRadius: '50%',
                      border: `2px solid ${method === pm.id ? 'var(--saffron)' : 'rgba(255,255,255,0.3)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      {method === pm.id && <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--saffron)' }} />}
                    </div>
                  </Card>
                ))}
              </div>

              {/* Method-specific input */}
              <Card padding="24px">
                {method === 'upi' && (
                  <div>
                    <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
                      {UPI_APPS.map(app => (
                        <button
                          key={app}
                          onClick={() => setUpiApp(app)}
                          style={{
                            padding: '8px 16px', borderRadius: 8,
                            background: upiApp === app ? 'rgba(255,107,0,0.15)' : 'rgba(255,255,255,0.06)',
                            border: upiApp === app ? '1.5px solid rgba(255,107,0,0.4)' : '1.5px solid transparent',
                            color: upiApp === app ? 'var(--saffron)' : 'rgba(255,255,255,0.7)',
                            fontSize: 14, fontWeight: 600, cursor: 'pointer',
                            fontFamily: 'Rajdhani, sans-serif',
                            transition: 'all 0.2s',
                          }}
                        >{app}</button>
                      ))}
                    </div>
                    <div className="input-group">
                      <label>UPI ID</label>
                      <input className="input-field" placeholder="yourname@upi" value={upiId} onChange={e => setUpiId(e.target.value)} />
                    </div>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 8 }}>Demo: Leave blank and proceed</p>
                  </div>
                )}

                {method === 'card' && (
                  <div>
                    <div className="input-group" style={{ marginBottom: 14 }}>
                      <label>Card Number</label>
                      <input className="input-field" placeholder="1234 5678 9012 3456" value={cardNum} onChange={e => setCardNum(formatCard(e.target.value))} style={{ fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.05em' }} />
                    </div>
                    <div className="input-group" style={{ marginBottom: 14 }}>
                      <label>Cardholder Name</label>
                      <input className="input-field" placeholder="As on card" value={cardName} onChange={e => setCardName(e.target.value)} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                      <div className="input-group">
                        <label>Expiry (MM/YY)</label>
                        <input className="input-field" placeholder="MM/YY" value={cardExp} onChange={e => setCardExp(formatExp(e.target.value))} style={{ fontFamily: 'JetBrains Mono, monospace' }} />
                      </div>
                      <div className="input-group">
                        <label>CVV</label>
                        <input className="input-field" placeholder="•••" type="password" maxLength={3} value={cardCvv} onChange={e => setCardCvv(e.target.value)} style={{ fontFamily: 'JetBrains Mono, monospace' }} />
                      </div>
                    </div>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 12 }}>🔒 Your card details are encrypted end-to-end</p>
                  </div>
                )}

                {method === 'netbanking' && (
                  <div>
                    <div className="input-group">
                      <label>Select Bank</label>
                      <select className="input-field" value={bank} onChange={e => setBank(e.target.value)}>
                        {BANKS.map(b => <option key={b}>{b}</option>)}
                      </select>
                    </div>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 10 }}>You'll be redirected to your bank's secure portal</p>
                  </div>
                )}

                {method === 'wallet' && (
                  <div style={{ textAlign: 'center', padding: '20px 0', color: 'rgba(255,255,255,0.6)' }}>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>👛</div>
                    <div>You'll be redirected to your wallet app to complete payment</div>
                  </div>
                )}

                {method === 'emi' && (
                  <div style={{ textAlign: 'center', padding: '20px 0', color: 'rgba(255,255,255,0.6)' }}>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>📅</div>
                    <div>No-cost EMI available on HDFC, ICICI, and Axis Bank cards</div>
                    <div style={{ marginTop: 8, fontSize: 13 }}>Please select Card option and proceed</div>
                  </div>
                )}
              </Card>
            </>
          )}
        </div>

        {/* Right: Order summary */}
        <div style={{ position: 'sticky', top: 90 }}>
          <Card padding="24px">
            <h3 style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Order Summary</h3>
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{bookedTicket.train.name}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 16 }}>
              {bookedTicket.train.from} → {bookedTicket.train.to} · {new Date(bookedTicket.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
            </div>
            <div className="divider" style={{ margin: '0 0 16px' }} />
            {bookedTicket.passengers.map((p, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 8 }}>
                <span>{p.name || `Passenger ${i + 1}`} ({p.age || '--'})</span>
                <span>{bookedTicket.cls}</span>
              </div>
            ))}
            <div className="divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 18, fontWeight: 700 }}>Total</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 26, color: 'var(--saffron)', fontWeight: 700 }}>
                ₹{bookedTicket.totalFare.toLocaleString('en-IN')}
              </span>
            </div>

            {step !== 'otp' && (
              <>
                <div className="divider" />
                <button
                  className="btn-primary"
                  onClick={handlePay}
                  disabled={processing}
                  style={{ width: '100%', padding: 15, fontSize: 15 }}
                >
                  {processing
                    ? <span style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}><span className="spinner" /> Processing...</span>
                    : `Pay ₹${bookedTicket.totalFare.toLocaleString('en-IN')}`}
                </button>
                <p style={{ textAlign: 'center', fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 10 }}>
                  🔒 Secured by RailConnect Pay · PCI-DSS Compliant
                </p>
              </>
            )}
          </Card>

          <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center', gap: 16, opacity: 0.4, flexWrap: 'wrap' }}>
            {['VISA', 'Mastercard', 'RuPay', 'UPI', 'Net Banking'].map(b => (
              <span key={b} style={{ fontSize: 11, fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, letterSpacing: '0.05em' }}>{b}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}