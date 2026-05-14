import { tokens } from '../styles/tokens';

const ShieldCheck = ({ size = 13 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></svg>);
const Globe = ({ size = 12 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>);
const Check = ({ size = 11 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>);
const ChevronRight = ({ size = 11 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>);
const Fingerprint = ({ size = 16 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" /><path d="M14 13.12c0 2.38 0 6.38-1 8.88" /><path d="M2 12a10 10 0 0 1 18-6" /></svg>);

export default function HRHeader({ candidateName, candidateId, verifiedCount, totalCount, hiddenFieldsCount }) {
  return (
    <>
      {/* ATS-style top bar */}
      <div className="border-b" style={{ backgroundColor: '#fff', borderColor: tokens.line }}>
        <div className="max-w-[1500px] mx-auto px-6 md:px-10 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded text-[10px] font-bold" style={{ backgroundColor: '#FF6B35', color: '#fff', fontFamily: tokens.fontBody }}>W</div>
              <span className="text-[13px] font-semibold" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>Workday Recruiting</span>
              <span className="text-[11px]" style={{ fontFamily: tokens.fontBody, color: tokens.inkSoft, opacity: 0.5 }}>· Acme Corp</span>
            </div>
            <nav className="hidden items-center gap-5 md:flex">
              {['Pipeline', 'Candidates', 'Requisitions', 'Reports'].map((x) => (
                <span key={x} className="text-[12.5px]" style={{ fontFamily: tokens.fontBody, color: x === 'Candidates' ? tokens.ink : tokens.inkSoft, fontWeight: x === 'Candidates' ? 600 : 400, opacity: x === 'Candidates' ? 1 : 0.6 }}>{x}</span>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px]" style={{ borderColor: tokens.line, fontFamily: tokens.fontMono, color: tokens.inkSoft }}>
              <Fingerprint size={11} /> verified via VeriFast
            </div>
            <div className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold" style={{ backgroundColor: tokens.ink, color: tokens.paper, fontFamily: tokens.fontBody }}>PR</div>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 pt-5">
        <div className="flex items-center gap-1.5 text-[11.5px]" style={{ fontFamily: tokens.fontBody, color: tokens.inkSoft, opacity: 0.6 }}>
          <span>Candidates</span>
          <ChevronRight size={11} />
          <span>SDE Intern · Summer 2026</span>
          <ChevronRight size={11} />
          <span style={{ color: tokens.ink, opacity: 1, fontWeight: 600 }}>{candidateName}</span>
        </div>
      </div>

      {/* Candidate header card */}
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 pt-4">
        <div className="rounded-2xl border bg-white p-6" style={{ borderColor: tokens.line }}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl text-[20px] font-bold" style={{ backgroundColor: tokens.ink, color: tokens.paper, fontFamily: tokens.fontDisplay }}>
                {candidateName.split(' ').map((n) => n[0]).join('')}
              </div>
              <div>
                <h1 className="text-[28px] leading-tight tracking-tight" style={{ fontFamily: tokens.fontDisplay, color: tokens.ink }}>{candidateName}</h1>
                <div className="mt-1 flex items-center gap-3 text-[13px]" style={{ fontFamily: tokens.fontBody, color: tokens.inkSoft }}>
                  <span>Applied · SDE Intern, Summer 2026</span>
                  <span style={{ opacity: 0.4 }}>•</span>
                  <span>Stage 2 of 5 · Tech screen</span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold" style={{ backgroundColor: tokens.emerald, color: '#fff', fontFamily: tokens.fontBody }}>
                    <ShieldCheck size={13} /> Cryptographically Verified
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-medium" style={{ borderColor: tokens.line, backgroundColor: '#fff', fontFamily: tokens.fontBody, color: tokens.ink }}>
                    <Globe size={12} style={{ color: tokens.inkSoft }} /> Verified in browser · no wallet needed
                  </div>
                  <div className="flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px]" style={{ borderColor: tokens.line, fontFamily: tokens.fontMono, color: tokens.inkSoft }}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: tokens.emerald }} /> verified · 2.4s ago
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden md:flex flex-col items-end gap-2">
              <div className="rounded-md px-2.5 py-1 text-[10px] uppercase tracking-[0.16em]" style={{ fontFamily: tokens.fontMono, backgroundColor: tokens.paperWarm, color: tokens.inkSoft }}>
                verifast id · {candidateId}
              </div>
              <button className="rounded-lg border px-3 py-1.5 text-[12px] font-semibold hover:bg-slate-50" style={{ borderColor: tokens.line, fontFamily: tokens.fontBody, color: tokens.ink, backgroundColor: '#fff' }}>
                Move to next stage →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 pt-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard label="Verification time" value="2.4s" trend="vs 9.2 days manual" positive />
          <StatCard label="Credentials verified" value={`${verifiedCount} / ${totalCount}`} trend="all signatures valid" positive />
          <StatCard label="Issuer trust score" value="A+" trend="all on chain registry" positive />
          <StatCard label="Hidden by candidate" value={hiddenFieldsCount} trend={hiddenFieldsCount > 0 ? 'selective disclosure active' : 'fully transparent'} neutral={hiddenFieldsCount === 0} />
        </div>
      </div>
    </>
  );
}

function StatCard({ label, value, trend, positive, neutral }) {
  return (
    <div className="rounded-xl border bg-white p-4" style={{ borderColor: tokens.line }}>
      <div className="text-[10px] uppercase tracking-[0.16em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>{label}</div>
      <div className="mt-2 text-[24px] leading-none tracking-tight" style={{ fontFamily: tokens.fontDisplay, color: tokens.ink }}>{value}</div>
      <div className="mt-2 flex items-center gap-1 text-[11px]" style={{ fontFamily: tokens.fontBody, color: positive ? tokens.emerald : tokens.inkSoft }}>
        {positive && <Check size={11} />} {trend}
      </div>
    </div>
  );
}