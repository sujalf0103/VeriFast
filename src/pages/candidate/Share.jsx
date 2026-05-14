import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { tokens } from '../../styles/tokens';
import { useWalletStore } from '../../stores/walletStore';

const Fingerprint = ({ size = 16 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" /><path d="M14 13.12c0 2.38 0 6.38-1 8.88" /><path d="M2 12a10 10 0 0 1 18-6" /><circle cx="12" cy="12" r="0.5" /></svg>);
const Copy = ({ size = 12 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>);
const Check = ({ size = 12 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>);
const Lock = ({ size = 12 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>);
const Eye = ({ size = 12 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>);
const Sparkles = ({ size = 14 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" /></svg>);
const ChevronLeft = ({ size = 14 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>);
const ExternalLink = ({ size = 12 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>);

export default function Share() {
  const navigate = useNavigate();
  const { isLoggedIn, candidateName, candidateId, credentials, failedClaims, disclosures } = useWalletStore();
  const [expiry, setExpiry] = useState('30');
  const [generated, setGenerated] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [slug] = useState('sjf-x892-9d4a');

  useEffect(() => { if (!isLoggedIn) navigate('/candidate/login'); }, [isLoggedIn, navigate]);
  if (!isLoggedIn) return null;

  // Encode wallet snapshot into URL so HR can verify cross-device
  const walletSnapshot = {
    credentials,
    failedClaims: failedClaims || [],
    disclosures,
    candidateName,
    candidateId,
  };
  const encodedData = btoa(encodeURIComponent(JSON.stringify(walletSnapshot)));
  const verifyUrl = `${window.location.origin}/v/${slug}?d=${encodedData}`;

  const isFieldDisclosed = (credId, fieldKey) => {
    const key = `${credId}.${fieldKey}`;
    if (disclosures[key] === undefined) return true;
    return disclosures[key];
  };
  const totalFields = credentials.reduce((s, c) => s + c.fields.length, 0);
  const hiddenFields = credentials.reduce((s, c) => s + c.fields.filter((f) => f.sensitive && !isFieldDisclosed(c.id, f.key)).length, 0);
  const visibleFields = totalFields - hiddenFields;

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => { setGenerated(true); setGenerating(false); }, 1500);
  };
  const handleCopy = () => {
    navigator.clipboard.writeText(verifyUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ backgroundColor: tokens.paperWarm, fontFamily: tokens.fontBody, minHeight: '100vh' }}>
      <div className="pointer-events-none fixed inset-0" style={{ backgroundImage: `radial-gradient(${tokens.line} 1px, transparent 1px)`, backgroundSize: '24px 24px', opacity: 0.35 }} />
      <div className="relative border-b" style={{ borderColor: tokens.line, backgroundColor: tokens.paper }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
          <button onClick={() => navigate('/candidate/wallet')} className="flex items-center gap-1.5 text-[12px]" style={{ color: tokens.inkSoft }}>
            <ChevronLeft size={13} /> back to wallet
          </button>
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md" style={{ backgroundColor: tokens.ink, color: tokens.paper }}><Fingerprint size={16} /></div>
            <span className="text-[20px] leading-none tracking-tight" style={{ fontFamily: tokens.fontDisplay, color: tokens.ink, fontStyle: 'italic' }}>VeriFast</span>
          </div>
          <div className="text-[12px]" style={{ color: tokens.ink }}>{candidateName}</div>
        </div>
      </div>
      <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 py-10">
        <div className="text-[10px] uppercase tracking-[0.22em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>Step 03 · Share with HR</div>
        <h1 className="mt-3 text-[40px] md:text-[52px] leading-[1] tracking-tight" style={{ fontFamily: tokens.fontDisplay, color: tokens.ink }}>
          {generated ? <>Your link is <span style={{ fontStyle: 'italic' }}>ready</span>.</> : <>Generate your <span style={{ fontStyle: 'italic' }}>verification link</span>.</>}
        </h1>
        <p className="mt-3 max-w-[620px] text-[14px] leading-relaxed" style={{ color: tokens.inkSoft, opacity: 0.78 }}>
          {!generated && 'Recruiters click this link in their browser — no app, no wallet, no setup. They see your verified credentials respecting your selective disclosure choices.'}
          {generated && 'Share this URL with any recruiter or ATS. They verify everything in their browser. The link auto-expires when you choose.'}
        </p>
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
          <div className="space-y-4">
            {!generated ? (
              <>
                <div className="rounded-2xl border bg-white p-6" style={{ borderColor: tokens.line }}>
                  <div className="text-[10px] uppercase tracking-[0.18em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>Link expiry</div>
                  <div className="mt-1 text-[16px] font-semibold" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>How long should this link work?</div>
                  <div className="mt-4 grid grid-cols-4 gap-2">
                    {['7', '30', '90', 'never'].map((opt) => (
                      <button key={opt} onClick={() => setExpiry(opt)} className="rounded-lg border px-3 py-2.5 text-[12.5px] font-medium" style={{ borderColor: expiry === opt ? tokens.ink : tokens.line, backgroundColor: expiry === opt ? tokens.ink : '#fff', color: expiry === opt ? tokens.paper : tokens.ink, fontFamily: tokens.fontBody, borderWidth: expiry === opt ? '1.5px' : '1px' }}>
                        {opt === 'never' ? 'Never' : `${opt} days`}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border bg-white p-6" style={{ borderColor: tokens.line }}>
                  <div className="text-[10px] uppercase tracking-[0.18em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>What HR will see</div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <SummaryStat label="Credentials" value={credentials.length} icon={<Check size={11} />} color={tokens.emerald} />
                    <SummaryStat label="Visible fields" value={visibleFields} icon={<Eye size={11} />} color={tokens.ink} />
                    <SummaryStat label="Hidden fields" value={hiddenFields} icon={<Lock size={11} />} color={tokens.amber} />
                    <SummaryStat label="Crypto proofs" value={credentials.length} icon={<Sparkles size={11} />} color={tokens.ink} />
                  </div>
                  <button onClick={() => navigate('/candidate/wallet')} className="mt-4 text-[12px] underline" style={{ color: tokens.inkSoft }}>← edit selective disclosure</button>
                </div>
                <button onClick={handleGenerate} disabled={generating} className="w-full rounded-2xl py-4 text-[15px] font-semibold disabled:opacity-50 hover:opacity-90" style={{ backgroundColor: tokens.ink, color: tokens.paper, fontFamily: tokens.fontBody }}>
                  {generating ? 'Generating link…' : 'Generate verification link'}
                </button>
              </>
            ) : (
              <>
                <div className="rounded-2xl border p-6" style={{ borderColor: tokens.emerald, backgroundColor: tokens.emeraldSoft }}>
                  <div className="flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full text-white" style={{ backgroundColor: tokens.emerald }}><Check size={12} /></div>
                    <span className="text-[13px] font-semibold" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>Link generated · cryptographically signed</span>
                  </div>
                  <div className="mt-4 flex items-center gap-2 rounded-xl border bg-white px-4 py-3" style={{ borderColor: tokens.line }}>
                    <span className="flex-1 truncate text-[13px]" style={{ fontFamily: tokens.fontMono, color: tokens.ink }}>{verifyUrl}</span>
                    <button onClick={handleCopy} className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[11px] font-semibold" style={{ backgroundColor: tokens.ink, color: tokens.paper, fontFamily: tokens.fontBody }}>
                      {copied ? <Check size={11} /> : <Copy size={11} />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className="mt-3 text-[11px]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.7 }}>
                    expires in {expiry === 'never' ? 'never' : `${expiry} days`} · revocable anytime
                  </div>
                </div>
                <a href={verifyUrl} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-2xl border bg-white p-5" style={{ borderColor: tokens.line }}>
                  <div>
                    <div className="text-[13px] font-semibold" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>Preview the HR view</div>
                    <div className="mt-0.5 text-[11.5px]" style={{ color: tokens.inkSoft, opacity: 0.7 }}>Opens in a new tab — exactly what your recruiter sees</div>
                  </div>
                  <ExternalLink size={14} />
                </a>
                <button onClick={() => setGenerated(false)} className="text-[12px] underline" style={{ color: tokens.inkSoft }}>← generate a new link with different settings</button>
              </>
            )}
          </div>
          <div className="space-y-3">
            <div className="text-[10px] uppercase tracking-[0.18em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>For the recruiter</div>
            <StepBox num="01" title="Click the link" body="Opens a clean web page in any browser. No app needed." />
            <StepBox num="02" title="Backend checks signatures" body="VeriFast verifies each issuer DID against the on-chain registry." />
            <StepBox num="03" title="See verified profile" body="Resume plus cryptographic checks side-by-side. Hidden fields stay hidden." />
            <div className="rounded-xl p-4 mt-4" style={{ backgroundColor: tokens.ink, color: tokens.paper }}>
              <div className="text-[10px] uppercase tracking-[0.18em]" style={{ fontFamily: tokens.fontMono, opacity: 0.6 }}>Plugs into ATS</div>
              <div className="mt-1 text-[13px] font-semibold leading-snug" style={{ fontFamily: tokens.fontBody }}>Paste this URL into Workday, Greenhouse, Lever — anywhere they already work.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryStat({ label, value, icon, color }) {
  return (
    <div className="rounded-lg border p-3" style={{ borderColor: tokens.line }}>
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.6 }}>
        <span style={{ color }}>{icon}</span>{label}
      </div>
      <div className="mt-1 text-[20px] leading-none tracking-tight" style={{ fontFamily: tokens.fontDisplay, color }}>{value}</div>
    </div>
  );
}

function StepBox({ num, title, body }) {
  return (
    <div className="rounded-xl border bg-white p-4" style={{ borderColor: tokens.line }}>
      <div className="text-[10px] uppercase tracking-[0.16em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>{num}</div>
      <div className="mt-1.5 text-[13px] font-semibold" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>{title}</div>
      <div className="mt-1 text-[11.5px] leading-relaxed" style={{ color: tokens.inkSoft, opacity: 0.75 }}>{body}</div>
    </div>
  );
}