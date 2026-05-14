import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { tokens } from '../../styles/tokens';
import { useWalletStore } from '../../stores/walletStore';

const Fingerprint = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2c0 .47 0 1.17-.02 2"/></svg>
);
const ChevronLeft = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
);
const ShieldCheck = ({ size = 16, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || 'currentColor'} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
);

export default function Login() {
  const navigate = useNavigate();
  const login = useWalletStore((s) => s.login);
  const [step, setStep] = useState('aadhaar'); // 'aadhaar' | 'otp'
  const [aadhaar, setAadhaar] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAadhaarSubmit = () => {
    if (aadhaar.length !== 12) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
    }, 1000);
  };

  const handleOtpSubmit = () => {
    if (otp.length !== 6) return;
    setLoading(true);
    setTimeout(() => {
      // Mock login — in production, this would validate via DigiLocker API
      login('Sujal Fulsaundar', 'sjf-x892');
      navigate('/candidate/dashboard');
    }, 1200);
  };

  return (
    <div
      style={{ backgroundColor: tokens.paperWarm, fontFamily: tokens.fontBody, minHeight: '100vh' }}
    >
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage: `radial-gradient(${tokens.line} 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
          opacity: 0.35,
        }}
      />

      {/* Top bar */}
      <div className="relative px-6 md:px-10 py-6 flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 text-[12px]"
          style={{ color: tokens.inkSoft, fontFamily: tokens.fontBody }}
        >
          <ChevronLeft size={13} />
          back
        </button>
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md" style={{ backgroundColor: tokens.ink, color: tokens.paper }}>
            <Fingerprint size={16} />
          </div>
          <span className="text-[20px] leading-none tracking-tight" style={{ fontFamily: tokens.fontDisplay, color: tokens.ink, fontStyle: 'italic' }}>
            VeriFast
          </span>
        </div>
        <div style={{ width: 60 }} />
      </div>

      {/* Login card */}
      <div className="relative max-w-[440px] mx-auto px-6 pt-12 md:pt-20">
        <div className="text-[10px] uppercase tracking-[0.22em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>
          {step === 'aadhaar' ? 'Step 01 · Identity' : 'Step 02 · One-time password'}
        </div>
        <h1 className="mt-4 text-[36px] leading-[1.05] tracking-tight" style={{ fontFamily: tokens.fontDisplay, color: tokens.ink }}>
          {step === 'aadhaar' ? <>Sign in with <span style={{ fontStyle: 'italic' }}>DigiLocker</span></> : <>Check your <span style={{ fontStyle: 'italic' }}>phone</span></>}
        </h1>
        <p className="mt-3 text-[14px] leading-relaxed" style={{ color: tokens.inkSoft, opacity: 0.78 }}>
          {step === 'aadhaar'
            ? 'We use your Aadhaar via DigiLocker only to fetch your verified records. Your number never leaves your device.'
            : `We sent a 6-digit code to the number linked to Aadhaar ending in ${aadhaar.slice(-4)}.`}
        </p>

        <div className="mt-8 rounded-2xl border bg-white p-6" style={{ borderColor: tokens.line }}>
          {step === 'aadhaar' ? (
            <>
              <label className="text-[11px] uppercase tracking-[0.16em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.6 }}>
                Aadhaar number
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={12}
                value={aadhaar}
                onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, ''))}
                placeholder="XXXX XXXX XXXX"
                className="mt-2 w-full rounded-lg border px-3 py-3 text-[16px] outline-none focus:border-current"
                style={{ borderColor: tokens.line, fontFamily: tokens.fontMono, color: tokens.ink, letterSpacing: '0.08em' }}
              />
              <div className="mt-2 text-[10.5px]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.6 }}>
                Demo: enter any 12 digits. Try 1234 5678 9012.
              </div>
              <button
                onClick={handleAadhaarSubmit}
                disabled={aadhaar.length !== 12 || loading}
                className="mt-5 w-full rounded-xl px-5 py-3 text-[14px] font-semibold transition-opacity disabled:opacity-30"
                style={{ backgroundColor: tokens.ink, color: tokens.paper, fontFamily: tokens.fontBody }}
              >
                {loading ? 'Contacting DigiLocker…' : 'Send OTP'}
              </button>
            </>
          ) : (
            <>
              <label className="text-[11px] uppercase tracking-[0.16em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.6 }}>
                One-time password
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="XXXXXX"
                className="mt-2 w-full rounded-lg border px-3 py-3 text-[22px] text-center outline-none"
                style={{ borderColor: tokens.line, fontFamily: tokens.fontMono, color: tokens.ink, letterSpacing: '0.3em' }}
                autoFocus
              />
              <div className="mt-2 text-[10.5px]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.6 }}>
                Demo: enter any 6 digits.
              </div>
              <button
                onClick={handleOtpSubmit}
                disabled={otp.length !== 6 || loading}
                className="mt-5 w-full rounded-xl px-5 py-3 text-[14px] font-semibold transition-opacity disabled:opacity-30"
                style={{ backgroundColor: tokens.ink, color: tokens.paper, fontFamily: tokens.fontBody }}
              >
                {loading ? 'Verifying…' : 'Enter wallet'}
              </button>
              <button
                onClick={() => { setStep('aadhaar'); setOtp(''); }}
                className="mt-3 w-full text-[12px]"
                style={{ color: tokens.inkSoft, fontFamily: tokens.fontBody }}
              >
                Use a different number
              </button>
            </>
          )}
        </div>

        <div className="mt-6 flex items-center justify-center gap-1.5 text-[11px]" style={{ color: tokens.inkSoft, opacity: 0.7 }}>
          <ShieldCheck size={12} color={tokens.emerald} />
          End-to-end encrypted · Aadhaar never stored
        </div>
      </div>
    </div>
  );
}