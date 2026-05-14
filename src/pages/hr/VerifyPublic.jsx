import { useState, useMemo } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { tokens } from '../../styles/tokens';
import { useWalletStore } from '../../stores/walletStore';
import PDFViewer from '../../components/PDFViewer';
import AuditLog from '../../components/AuditLog';
import HRHeader from '../../components/HRHeader';
import HRClaimRow from '../../components/HRClaimRow';

const Fingerprint = ({ size = 16 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" /><path d="M2 12a10 10 0 0 1 18-6" /><path d="M14 13.12c0 2.38 0 6.38-1 8.88" /></svg>);
const Download = ({ size = 13 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>);
const RefreshCw = ({ size = 13 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 15-6.7L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-15 6.7L3 16" /><path d="M3 21v-5h5" /></svg>);
const ScanLine = ({ size = 12 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><path d="M7 12h10" /></svg>);
const KeyRound = ({ size = 12 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M2 18.8V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.2a2 2 0 0 0 1.4-.6l.8-.8a6.5 6.5 0 1 0-4-4z" /></svg>);
const Lock = ({ size = 12 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>);
const Activity = ({ size = 12 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-2.5a2 2 0 0 0-1.9 1.5l-2.4 8.4a.5.5 0 0 1-1 0L9.2 2.2a.5.5 0 0 0-1 0L5.9 10.5A2 2 0 0 1 4 12H2" /></svg>);
const XIcon = ({ size = 13 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>);

export default function VerifyPublic() {
  const navigate = useNavigate();
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const [replayKey, setReplayKey] = useState(0);

  // Decode wallet snapshot from URL (for cross-device sharing)
  const urlData = useMemo(() => {
    const encoded = searchParams.get('d');
    if (!encoded) return null;
    try {
      return JSON.parse(decodeURIComponent(atob(encoded)));
    } catch (e) {
      console.error('Failed to decode URL data', e);
      return null;
    }
  }, [searchParams]);

  // Fall back to local wallet store if no URL data (same-device demo)
  const localStore = useWalletStore();
  const credentials = urlData?.credentials || localStore.credentials;
  const failedClaims = urlData?.failedClaims || localStore.failedClaims;
  const disclosures = urlData?.disclosures || localStore.disclosures;
  const candidateName = urlData?.candidateName || localStore.candidateName;
  const candidateId = urlData?.candidateId || localStore.candidateId;

  const isFieldDisclosed = (credId, fieldKey) => {
    const key = `${credId}.${fieldKey}`;
    if (disclosures[key] === undefined) return true;
    return disclosures[key];
  };

  const hiddenFieldsCount = credentials.reduce((sum, c) => sum + c.fields.filter((f) => f.sensitive && !isFieldDisclosed(c.id, f.key)).length, 0);
  const displayName = candidateName || 'Sujal Fulsaundar';
  const displayId = candidateId || slug || 'sjf-x892';
  const safeFailed = failedClaims || [];
  const totalExtracted = credentials.length + safeFailed.length;

  if (credentials.length === 0 && safeFailed.length === 0) {
    return (
      <div style={{ backgroundColor: '#FAFAF8', minHeight: '100vh', fontFamily: tokens.fontBody }}>
        <div className="max-w-[700px] mx-auto px-6 pt-32 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl mb-5" style={{ backgroundColor: tokens.ink, color: tokens.paper }}>
            <Fingerprint size={20} />
          </div>
          <h1 className="text-[32px] tracking-tight" style={{ fontFamily: tokens.fontDisplay, color: tokens.ink }}>No verification data found</h1>
          <p className="mt-3 text-[14px] leading-relaxed" style={{ color: tokens.inkSoft }}>
            This link references slug <code style={{ fontFamily: tokens.fontMono, backgroundColor: tokens.paperWarm, padding: '2px 6px', borderRadius: '4px' }}>{slug}</code> but no candidate credentials are loaded yet.
          </p>
          <p className="mt-2 text-[13px]" style={{ color: tokens.inkSoft, opacity: 0.7 }}>For the demo: go through the candidate flow first (upload resume → verify → generate link), then open this URL.</p>
          <button onClick={() => navigate('/')} className="mt-6 rounded-xl px-5 py-2.5 text-[13px] font-semibold" style={{ backgroundColor: tokens.ink, color: tokens.paper }}>Back to landing</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#FAFAF8', minHeight: '100vh', fontFamily: tokens.fontBody }}>
      <HRHeader candidateName={displayName} candidateId={displayId} verifiedCount={credentials.length} totalCount={totalExtracted} hiddenFieldsCount={hiddenFieldsCount} />

      <div className="max-w-[1500px] mx-auto px-6 md:px-10 pt-6">
        <div className="flex items-center gap-1 border-b" style={{ borderColor: tokens.line }}>
          {['Verification', 'Resume', 'Notes', 'Interviews', 'Offer'].map((t) => (
            <button key={t} className="px-4 py-2.5 text-[13px]" style={{ fontFamily: tokens.fontBody, color: t === 'Verification' ? tokens.ink : tokens.inkSoft, fontWeight: t === 'Verification' ? 700 : 500, opacity: t === 'Verification' ? 1 : 0.6, borderBottom: t === 'Verification' ? `2px solid ${tokens.ink}` : '2px solid transparent', marginBottom: '-1px' }}>{t}</button>
          ))}
        </div>
      </div>

      <div className="max-w-[1500px] mx-auto px-6 md:px-10 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr_360px] gap-5">
          <div className="lg:sticky lg:top-6 lg:self-start" style={{ height: 'calc(100vh - 100px)', minHeight: '600px' }}>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.18em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>Source resume</span>
              <a href="/Resume_Finance.pdf" download className="flex items-center gap-1 text-[11px]" style={{ color: tokens.inkSoft, fontFamily: tokens.fontMono }}>
                <Download size={12} /> download
              </a>
            </div>
            <PDFViewer src="/Resume_Finance.pdf" fileName="Resume_Finance.pdf" height="100%" />
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.18em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>Resume claims · {totalExtracted} extracted</span>
              <button onClick={() => setReplayKey((k) => k + 1)} className="flex items-center gap-1.5 rounded-lg border bg-white px-2.5 py-1 text-[11px]" style={{ borderColor: tokens.line, fontFamily: tokens.fontBody, color: tokens.ink }}>
                <RefreshCw size={11} /> re-verify
              </button>
            </div>
            <div className="space-y-3">
              {credentials.map((cred) => (<HRClaimRow key={cred.id} credential={cred} isFieldDisclosed={isFieldDisclosed} />))}
              {safeFailed.length > 0 && (
                <>
                  <div className="pt-4 pb-2">
                    <div className="text-[10px] uppercase tracking-[0.18em]" style={{ fontFamily: tokens.fontMono, color: tokens.ruby, opacity: 0.85 }}>Failed to verify · {safeFailed.length}</div>
                    <div className="mt-1 text-[12px]" style={{ fontFamily: tokens.fontBody, color: tokens.inkSoft }}>VeriFast surfaces every claim the candidate submitted — even ones we couldn't verify yet — so HR sees the full picture.</div>
                  </div>
                  {safeFailed.map((claim) => (<FailedClaimRow key={claim.id} claim={claim} />))}
                </>
              )}
            </div>
          </div>

          <div className="space-y-4 lg:sticky lg:top-6 lg:self-start">
            <AuditLog credentials={credentials} hiddenFieldsCount={hiddenFieldsCount} replayKey={replayKey} />

            <div className="rounded-2xl border bg-white p-5" style={{ borderColor: tokens.line }}>
              <div className="text-[10px] uppercase tracking-[0.18em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>Architecture</div>
              <div className="mt-2 text-[14px] font-semibold leading-snug" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>No PII left this browser.</div>
              <div className="mt-3 space-y-2.5">
                <ArchLine icon={<ScanLine size={12} />} label="W3C Verifiable Credential" detail="off-chain" />
                <ArchLine icon={<KeyRound size={12} />} label="Issuer DID signature" detail="on-chain registry" />
                <ArchLine icon={<Lock size={12} />} label="Selective disclosure proof" detail="zkBBS+" />
                <ArchLine icon={<Activity size={12} />} label="Revocation status" detail="status list 2021" />
              </div>
              <div className="mt-4 rounded-lg p-3 text-[11px] leading-relaxed" style={{ backgroundColor: tokens.paperWarm, fontFamily: tokens.fontBody, color: tokens.inkSoft }}>
                <strong style={{ color: tokens.ink }}>DPDP / GDPR compliant.</strong> Only public issuer signatures live on chain. Candidate data stays in the candidate's wallet and is shared peer-to-peer.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1500px] mx-auto px-6 md:px-10 pb-8 pt-4 border-t" style={{ borderColor: tokens.line }}>
        <div className="flex items-center justify-between text-[11px]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.6 }}>
          <span>verified via verifast · slug: {displayId}</span>
          <span>W3C VC · BBS+ · DID Core · StatusList 2021</span>
        </div>
      </div>
    </div>
  );
}

function ArchLine({ icon, label, detail }) {
  return (
    <div className="flex items-center justify-between text-[11.5px]" style={{ fontFamily: tokens.fontBody }}>
      <span className="flex items-center gap-1.5" style={{ color: tokens.ink }}>
        <span style={{ color: tokens.inkSoft, opacity: 0.6 }}>{icon}</span> {label}
      </span>
      <span className="rounded-md px-1.5 py-0.5 text-[10px]" style={{ fontFamily: tokens.fontMono, backgroundColor: tokens.paperWarm, color: tokens.inkSoft }}>{detail}</span>
    </div>
  );
}

function FailedClaimRow({ claim }) {
  return (
    <div className="rounded-2xl border-2 p-5" style={{ borderColor: tokens.ruby, backgroundColor: tokens.rubySoft }}>
      <div className="flex items-start justify-between gap-3 border-b pb-4" style={{ borderColor: 'rgba(155,44,44,0.2)' }}>
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg shrink-0 text-white" style={{ backgroundColor: tokens.ruby }}>
            <XIcon size={13} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] uppercase tracking-[0.18em]" style={{ fontFamily: tokens.fontMono, color: tokens.ruby, opacity: 0.85 }}>{claim.type} · Verification failed</div>
            <div className="mt-0.5 text-[16px] font-semibold leading-snug" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>{claim.title}</div>
            <div className="mt-1 text-[12px]" style={{ fontFamily: tokens.fontBody, color: tokens.inkSoft }}>Claimed issuer: <strong style={{ color: tokens.ink }}>{claim.issuer}</strong></div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold shrink-0" style={{ backgroundColor: tokens.ruby, color: '#fff', fontFamily: tokens.fontBody }}>
          <XIcon size={12} /> Unverified
        </div>
      </div>
      <div className="pt-4">
        <div className="text-[10px] uppercase tracking-[0.16em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>Reason</div>
        <div className="mt-1.5 text-[13px] leading-relaxed" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>{claim.error || 'Issuer endpoint unreachable. Verification will retry automatically.'}</div>
        <div className="mt-3 text-[11.5px] leading-relaxed" style={{ fontFamily: tokens.fontBody, color: tokens.inkSoft, opacity: 0.8 }}>
          ⚠️ <strong style={{ color: tokens.ink }}>HR action:</strong> Treat as self-attested. Either request the candidate re-submit, or fall back to manual verification for this single claim.
        </div>
      </div>
    </div>
  );
}