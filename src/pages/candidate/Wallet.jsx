import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { tokens } from '../../styles/tokens';
import { useWalletStore } from '../../stores/walletStore';

const Fingerprint = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
    <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
    <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
    <path d="M2 12a10 10 0 0 1 18-6" />
    <path d="M2 16h.01" />
    <path d="M21.8 16c.2-2 .131-5.354 0-6" />
    <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
    <path d="M8.65 22c.21-.66.45-1.32.57-2" />
    <path d="M9 6.8a6 6 0 0 1 9 5.2c0 .47 0 1.17-.02 2" />
  </svg>
);

const Lock = ({ size = 11 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const Hash = ({ size = 9 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" x2="20" y1="9" y2="9" />
    <line x1="4" x2="20" y1="15" y2="15" />
    <line x1="10" x2="8" y1="3" y2="21" />
    <line x1="16" x2="14" y1="3" y2="21" />
  </svg>
);

const Eye = ({ size = 11 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOff = ({ size = 11 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
    <line x1="2" x2="22" y1="2" y2="22" />
  </svg>
);

const Share = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
    <polyline points="16 6 12 2 8 6" />
    <line x1="12" x2="12" y1="2" y2="15" />
  </svg>
);

const Sparkles = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
  </svg>
);

export default function Wallet() {
  const navigate = useNavigate();
  const { isLoggedIn, candidateName, credentials, disclosures, setDisclosure, logout } = useWalletStore();
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (!isLoggedIn) navigate('/candidate/login');
  }, [isLoggedIn, navigate]);

  if (!isLoggedIn) return null;

  // Initialize disclosure defaults: non-sensitive fields default to visible, sensitive to visible too (user can toggle off)
  const isFieldDisclosed = (credId, fieldKey) => {
    const key = `${credId}.${fieldKey}`;
    if (disclosures[key] === undefined) return true;
    return disclosures[key];
  };

  const visibleCredentials = filter === 'all'
    ? credentials
    : credentials.filter((c) => c.issuerType.toLowerCase().includes(filter));

  const totalSensitiveFields = credentials.reduce((sum, c) => sum + c.fields.filter((f) => f.sensitive).length, 0);
  const hiddenSensitiveCount = credentials.reduce((sum, c) => {
    return sum + c.fields.filter((f) => f.sensitive && !isFieldDisclosed(c.id, f.key)).length;
  }, 0);

  return (
    <div style={{ backgroundColor: tokens.paperWarm, fontFamily: tokens.fontBody, minHeight: '100vh' }}>
      <div className="pointer-events-none fixed inset-0" style={{ backgroundImage: `radial-gradient(${tokens.line} 1px, transparent 1px)`, backgroundSize: '24px 24px', opacity: 0.35 }} />

      {/* Top bar */}
      <div className="relative border-b" style={{ borderColor: tokens.line, backgroundColor: tokens.paper }}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md" style={{ backgroundColor: tokens.ink, color: tokens.paper }}>
              <Fingerprint size={16} />
            </div>
            <span className="text-[20px] leading-none tracking-tight" style={{ fontFamily: tokens.fontDisplay, color: tokens.ink, fontStyle: 'italic' }}>
              VeriFast
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-[13px]" style={{ color: tokens.ink }}>{candidateName}</div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold" style={{ backgroundColor: tokens.ink, color: tokens.paper }}>
              {candidateName.split(' ').map((n) => n[0]).join('')}
            </div>
            <button onClick={() => { logout(); navigate('/'); }} className="text-[12px]" style={{ color: tokens.inkSoft }}>logout</button>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10 pt-10 pb-6">
        <div className="text-[10px] uppercase tracking-[0.22em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>
          Wallet · {credentials.length} verified credentials
        </div>
        <h1 className="mt-3 text-[40px] md:text-[52px] leading-[1] tracking-tight" style={{ fontFamily: tokens.fontDisplay, color: tokens.ink }}>
          Your <span style={{ fontStyle: 'italic' }}>verified</span> identity.
        </h1>
        <p className="mt-3 max-w-[640px] text-[14px] leading-relaxed" style={{ color: tokens.inkSoft, opacity: 0.78 }}>
          Every credential is cryptographically signed by its issuer. Toggle which sensitive fields recruiters can see — your degree stays verified either way.
        </p>

        {/* Action bar */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            onClick={() => navigate('/candidate/share')}
            className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-[13px] font-semibold hover:opacity-90"
            style={{ backgroundColor: tokens.ink, color: tokens.paper, fontFamily: tokens.fontBody }}
          >
            <Share size={13} />
            Generate verification link
          </button>
          <div className="flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px]" style={{ borderColor: tokens.line, backgroundColor: '#fff', fontFamily: tokens.fontMono, color: tokens.inkSoft }}>
            <Lock size={11} />
            {hiddenSensitiveCount} of {totalSensitiveFields} sensitive fields hidden
          </div>
        </div>
      </div>

      {/* Credential grid */}
      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleCredentials.map((cred) => (
            <CredentialCard
              key={cred.id}
              cred={cred}
              isFieldDisclosed={isFieldDisclosed}
              setDisclosure={setDisclosure}
            />
          ))}
        </div>

        {credentials.length === 0 && (
          <div className="rounded-2xl border p-10 text-center" style={{ borderColor: tokens.line, backgroundColor: '#fff' }}>
            <div className="text-[14px]" style={{ color: tokens.inkSoft }}>
              Your wallet is empty. <button onClick={() => navigate('/candidate/dashboard')} className="underline" style={{ color: tokens.ink }}>Upload a resume</button> to add credentials.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CredentialCard({ cred, isFieldDisclosed, setDisclosure }) {
  return (
    <div className="rounded-2xl border overflow-hidden flex flex-col" style={{ borderColor: tokens.line, backgroundColor: '#fff' }}>
      {/* Issuer banner */}
      <div className="px-4 py-2.5 flex items-center justify-between" style={{ backgroundColor: cred.issuerColor }}>
        <span className="text-[11px] font-semibold text-white" style={{ fontFamily: tokens.fontBody, letterSpacing: '0.02em' }}>
          {cred.issuer}
        </span>
        <span className="text-[9.5px] uppercase tracking-[0.15em] text-white/70" style={{ fontFamily: tokens.fontMono }}>
          W3C VC
        </span>
      </div>

      {/* Body */}
      <div className="p-4 flex-1">
        <div className="text-[9.5px] uppercase tracking-[0.16em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>
          {cred.type}
        </div>
        <h3 className="mt-1 text-[14px] font-semibold leading-snug" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>
          {cred.title}
        </h3>

        {/* Fields */}
        <div className="mt-3 space-y-2">
          {cred.fields.map((f) => {
            const disclosed = isFieldDisclosed(cred.id, f.key);
            return (
              <div key={f.key} className="flex items-center justify-between text-[11.5px]">
                <span style={{ fontFamily: tokens.fontBody, color: tokens.inkSoft, opacity: 0.65 }}>
                  {f.label}
                </span>
                <span className="flex items-center gap-1.5">
                  {f.sensitive && !disclosed ? (
                    <span className="flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px]" style={{ fontFamily: tokens.fontMono, backgroundColor: tokens.paperWarm, color: tokens.inkSoft }}>
                      <Lock size={9} />
                      hidden
                    </span>
                  ) : (
                    <span className="font-medium" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>
                      {f.value}
                    </span>
                  )}
                </span>
              </div>
            );
          })}
        </div>

        {/* Selective disclosure toggles for sensitive fields */}
        {cred.fields.some((f) => f.sensitive) && (
          <div className="mt-4 pt-3 border-t" style={{ borderColor: tokens.lineSoft }}>
            <div className="text-[10px] uppercase tracking-[0.16em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>
              Selective disclosure
            </div>
            <div className="mt-2 space-y-2">
              {cred.fields.filter((f) => f.sensitive).map((f) => {
                const disclosed = isFieldDisclosed(cred.id, f.key);
                return (
                  <button
                    key={f.key}
                    onClick={() => setDisclosure(cred.id, f.key, !disclosed)}
                    className="w-full flex items-center justify-between gap-3 text-left"
                  >
                    <div className="flex items-center gap-1.5 flex-1">
                      {disclosed ? <Eye size={11} /> : <EyeOff size={11} />}
                      <span className="text-[12px]" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>
                        Disclose {f.label}
                      </span>
                    </div>
                    <span className="relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors" style={{ backgroundColor: disclosed ? tokens.emerald : '#CFCBBE' }}>
                      <span className="inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform" style={{ transform: disclosed ? 'translateX(18px)' : 'translateX(2px)', marginTop: '2px' }} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-2.5 border-t flex items-center justify-between text-[9.5px]" style={{ borderColor: tokens.lineSoft, fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.6 }}>
        <span className="flex items-center gap-1">
          <Hash size={9} />
          {cred.issuerDID.slice(0, 24)}…
        </span>
        <span>signed · {cred.issuedOn}</span>
      </div>
    </div>
  );
}