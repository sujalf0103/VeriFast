import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { tokens } from '../../styles/tokens';
import { useWalletStore } from '../../stores/walletStore';
import PDFViewer from '../../components/PDFViewer';
import ClaimRow from '../../components/ClaimRow';
import { extractClaimsFromResume, verifyAllClaims, STAGES } from '../../services/verificationService';

const Fingerprint = ({ size = 16 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" /><path d="M14 13.12c0 2.38 0 6.38-1 8.88" /><path d="M2 12a10 10 0 0 1 18-6" /></svg>);
const Sparkles = ({ size = 14 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" /></svg>);
const ArrowRight = ({ size = 14 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>);
const Check = ({ size = 11 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>);

export default function Extract() {
  const navigate = useNavigate();
  const { isLoggedIn, candidateName, resumeUploaded, addCredential, addFailedClaim, clearCredentials } = useWalletStore();
  const [claims] = useState(() => extractClaimsFromResume());
  const [claimStages, setClaimStages] = useState(() => {
    const initial = {};
    claims.forEach((c) => { initial[c.id] = STAGES.PENDING; });
    return initial;
  });
  const [signatures, setSignatures] = useState({});
  const [verifying, setVerifying] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) navigate('/candidate/login');
    else if (!resumeUploaded) navigate('/candidate/dashboard');
  }, [isLoggedIn, resumeUploaded, navigate]);

  if (!isLoggedIn || !resumeUploaded) return null;

  const handleVerifyAll = async () => {
    setVerifying(true);
    clearCredentials();

    const results = await verifyAllClaims(claims, (claimId, stage) => {
      setClaimStages((prev) => ({ ...prev, [claimId]: stage }));
    });

    results.forEach((r) => {
      if (r.success) {
        setSignatures((prev) => ({ ...prev, [r.claimId]: r.credential.signature }));
        addCredential(r.credential);
      } else {
        const failedClaim = claims.find((c) => c.id === r.claimId);
        if (failedClaim) addFailedClaim({ ...failedClaim, error: r.error });
      }
    });

    setDone(true);
    setVerifying(false);
  };

  const verifiedCount = Object.values(claimStages).filter((s) => s === STAGES.VERIFIED).length;
  const failedCount = Object.values(claimStages).filter((s) => s === STAGES.FAILED).length;

  return (
    <div style={{ backgroundColor: tokens.paperWarm, fontFamily: tokens.fontBody, minHeight: '100vh' }}>
      <div className="border-b" style={{ borderColor: tokens.line, backgroundColor: tokens.paper }}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md" style={{ backgroundColor: tokens.ink, color: tokens.paper }}><Fingerprint size={16} /></div>
            <span className="text-[20px] leading-none tracking-tight" style={{ fontFamily: tokens.fontDisplay, color: tokens.ink, fontStyle: 'italic' }}>VeriFast</span>
          </div>
          <div className="flex items-center gap-3 text-[12px]" style={{ color: tokens.inkSoft }}>
            <span>{candidateName}</span>
            <span className="h-3 w-px" style={{ backgroundColor: tokens.line }} />
            <button onClick={() => navigate('/candidate/dashboard')} style={{ color: tokens.inkSoft }}>← back to dashboard</button>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-8 pb-4">
        <div className="text-[10px] uppercase tracking-[0.22em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>Step 02 · Claim extraction & verification</div>
        <h1 className="mt-3 text-[32px] md:text-[44px] leading-[1] tracking-tight" style={{ fontFamily: tokens.fontDisplay, color: tokens.ink }}>
          {done ? <>Verification <span style={{ fontStyle: 'italic' }}>complete</span>.</> : <>We found <span style={{ fontStyle: 'italic' }}>{claims.length} claims</span> in your resume.</>}
        </h1>
        <p className="mt-2 max-w-[700px] text-[14px] leading-relaxed" style={{ color: tokens.inkSoft, opacity: 0.78 }}>
          {!verifying && !done && 'Each claim will be verified directly with its issuer — IIT Bombay, CBSE, employers, and clubs. The candidate cannot edit these once verified.'}
          {verifying && 'Contacting issuers in parallel… each runs at its own pace, as real APIs do.'}
          {done && `${verifiedCount} of ${claims.length} verified successfully${failedCount > 0 ? ` · ${failedCount} failed` : ''}. Click below to view your wallet.`}
        </p>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pb-4">
        <div className="grid grid-cols-3 gap-3">
          <Stat label="Total claims" value={claims.length} color={tokens.ink} />
          <Stat label="Verified" value={verifiedCount} color={tokens.emerald} suffix={`/ ${claims.length}`} />
          <Stat label="Failed" value={failedCount} color={failedCount > 0 ? tokens.ruby : tokens.inkSoft} />
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-6">
          <div className="lg:sticky lg:top-6 lg:self-start" style={{ height: 'calc(100vh - 240px)' }}>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.18em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>Source document</span>
              <span className="text-[10.5px]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.6 }}>1 page · pdf</span>
            </div>
            <PDFViewer src="/Resume_Finance.pdf" fileName="Resume_Finance.pdf" height="100%" />
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.18em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>Extracted claims · {claims.length}</span>
              {!verifying && !done && (
                <button onClick={handleVerifyAll} className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-[13px] font-semibold hover:opacity-90" style={{ backgroundColor: tokens.ink, color: tokens.paper, fontFamily: tokens.fontBody }}>
                  <Sparkles size={13} /> Verify all claims
                </button>
              )}
              {verifying && (
                <span className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px]" style={{ fontFamily: tokens.fontMono, color: tokens.amber, backgroundColor: tokens.amberSoft }}>
                  <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ backgroundColor: tokens.amber }} /> verifying…
                </span>
              )}
              {done && (
                <button onClick={() => navigate('/candidate/wallet')} className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-[13px] font-semibold hover:opacity-90" style={{ backgroundColor: tokens.emerald, color: '#fff', fontFamily: tokens.fontBody }}>
                  <Check size={13} /> View wallet <ArrowRight size={13} />
                </button>
              )}
            </div>

            <div className="space-y-2.5">
              {claims.map((claim) => (
                <ClaimRow key={claim.id} claim={claim} stage={claimStages[claim.id]} signature={signatures[claim.id]} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, color, suffix }) {
  return (
    <div className="rounded-xl border bg-white px-4 py-3" style={{ borderColor: tokens.line }}>
      <div className="text-[10px] uppercase tracking-[0.16em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>{label}</div>
      <div className="mt-1 flex items-baseline gap-1">
        <span className="text-[22px] leading-none tracking-tight" style={{ fontFamily: tokens.fontDisplay, color }}>{value}</span>
        {suffix && <span className="text-[12px]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>{suffix}</span>}
      </div>
    </div>
  );
}