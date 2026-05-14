import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { tokens } from '../styles/tokens';

// Icons — small inline SVG components (lucide-style)
const Fingerprint = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2c0 .47 0 1.17-.02 2"/>
  </svg>
);
const Wallet = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>
  </svg>
);
const Briefcase = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>
  </svg>
);
const ArrowRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
  </svg>
);
const ShieldCheck = ({ size = 16, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || 'currentColor'} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>
  </svg>
);

export default function Landing() {
  const navigate = useNavigate();
  const [hoveredRole, setHoveredRole] = useState(null);

  return (
    <div
      style={{ backgroundColor: tokens.paperWarm, fontFamily: tokens.fontBody, minHeight: '100vh' }}
    >
      {/* Decorative dot grid */}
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
        <div className="flex items-center gap-2.5">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-md"
            style={{ backgroundColor: tokens.ink, color: tokens.paper }}
          >
            <Fingerprint size={16} />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span
              className="text-[20px] leading-none tracking-tight"
              style={{ fontFamily: tokens.fontDisplay, color: tokens.ink, fontStyle: 'italic' }}
            >
              VeriFast
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.18em] hidden md:inline"
              style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}
            >
              v0.4 · prototype
            </span>
          </div>
        </div>

        <div
          className="hidden md:flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px]"
          style={{ borderColor: tokens.line, fontFamily: tokens.fontMono, color: tokens.inkSoft, backgroundColor: '#fff' }}
        >
          <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ backgroundColor: tokens.emerald }} />
          live · ideas program incubatee
        </div>
      </div>

      {/* Hero */}
      <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 pt-12 md:pt-20">
        <div
          className="text-[10px] uppercase tracking-[0.22em]"
          style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}
        >
          Background verification, reimagined
        </div>

        <h1
          className="mt-5 text-[48px] md:text-[80px] leading-[0.95] tracking-tight max-w-[900px]"
          style={{ fontFamily: tokens.fontDisplay, color: tokens.ink }}
        >
          Resumes that prove <span style={{ fontStyle: 'italic' }}>themselves</span>.
        </h1>

        <p
          className="mt-6 max-w-[600px] text-[15px] md:text-[17px] leading-[1.6]"
          style={{ color: tokens.inkSoft, opacity: 0.78 }}
        >
          The 10-day background check is dead. Candidates carry cryptographically signed credentials
          from their college, past employers, and certifications — verified in 2.4 seconds, in any browser,
          with selective control over what's shared.
        </p>

        {/* Role selector cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[860px]">
          <RoleCard
            role="candidate"
            icon={<Wallet size={20} />}
            tag="01 · Candidates"
            title="I'm a candidate"
            description="Build your verified credential wallet from your resume. Share with recruiters via one secure link. You control what's visible."
            cta="Enter wallet"
            highlight={hoveredRole === 'candidate'}
            onHover={() => setHoveredRole('candidate')}
            onLeave={() => setHoveredRole(null)}
            onClick={() => navigate('/candidate/login')}
          />
          <RoleCard
            role="hr"
            icon={<Briefcase size={20} />}
            tag="02 · Recruiters"
            title="I'm a recruiter"
            description="Receive a VeriFast link from a candidate. Open it in your browser — no app, no wallet, no setup. Verify in seconds, integrate with your ATS."
            cta="See sample verification"
            highlight={hoveredRole === 'hr'}
            onHover={() => setHoveredRole('hr')}
            onLeave={() => setHoveredRole(null)}
            onClick={() => navigate('/v/sjf-demo-x892')}
          />
        </div>

        {/* Trust strip */}
        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 pb-16">
          <TrustItem label="Cryptographically signed" />
          <TrustItem label="Selective disclosure" />
          <TrustItem label="Zero PII on-chain" />
          <TrustItem label="DPDP / GDPR compliant" />
        </div>
      </div>

      {/* Footer */}
      <div
        className="relative border-t mt-8 px-6 md:px-10 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3"
        style={{ borderColor: tokens.line }}
      >
        <div
          className="text-[11px]"
          style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.6 }}
        >
          verifast · built at desai sethi school of entrepreneurship · iit bombay
        </div>
        <div
          className="text-[11px]"
          style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.6 }}
        >
          W3C VC · BBS+ · DID Core
        </div>
      </div>
    </div>
  );
}

// --- Sub-components ---

function RoleCard({ icon, tag, title, description, cta, highlight, onHover, onLeave, onClick }) {
  return (
    <button
      onClick={onClick}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className="text-left rounded-2xl border p-7 transition-all duration-300 group"
      style={{
        borderColor: highlight ? tokens.ink : tokens.line,
        backgroundColor: '#fff',
        boxShadow: highlight ? '0 12px 32px -12px rgba(10,15,28,0.25)' : '0 0 0 rgba(0,0,0,0)',
        transform: highlight ? 'translateY(-2px)' : 'translateY(0)',
      }}
    >
      <div className="flex items-start justify-between">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl transition-colors"
          style={{
            backgroundColor: highlight ? tokens.ink : tokens.paperWarm,
            color: highlight ? tokens.paper : tokens.ink,
          }}
        >
          {icon}
        </div>
        <div
          className="text-[10px] uppercase tracking-[0.18em]"
          style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}
        >
          {tag}
        </div>
      </div>

      <h3
        className="mt-6 text-[26px] leading-tight tracking-tight"
        style={{ fontFamily: tokens.fontDisplay, color: tokens.ink }}
      >
        {title}
      </h3>

      <p
        className="mt-3 text-[13.5px] leading-relaxed"
        style={{ color: tokens.inkSoft, opacity: 0.78 }}
      >
        {description}
      </p>

      <div
        className="mt-6 flex items-center gap-2 text-[13px] font-semibold"
        style={{ color: tokens.ink }}
      >
        {cta}
        <span
          className="transition-transform duration-300"
          style={{ transform: highlight ? 'translateX(4px)' : 'translateX(0)' }}
        >
          <ArrowRight size={14} />
        </span>
      </div>
    </button>
  );
}

function TrustItem({ label }) {
  return (
    <div className="flex items-center gap-1.5 text-[12px]" style={{ color: tokens.inkSoft }}>
      <ShieldCheck size={13} color={tokens.emerald} />
      <span>{label}</span>
    </div>
  );
}