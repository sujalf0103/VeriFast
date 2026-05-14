import { tokens } from '../styles/tokens';

const Check = ({ size = 11 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>);
const Lock = ({ size = 10 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>);
const Hash = ({ size = 10 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="9" y2="9" /><line x1="4" x2="20" y1="15" y2="15" /><line x1="10" x2="8" y1="3" y2="21" /><line x1="16" x2="14" y1="3" y2="21" /></svg>);
const Activity = ({ size = 10 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.5.5 0 0 1-.96 0L9.24 2.18a.5.5 0 0 0-.96 0l-2.35 8.36A2 2 0 0 1 4 12H2" /></svg>);

export default function HRClaimRow({ credential, isFieldDisclosed }) {
  return (
    <div className="rounded-2xl border bg-white p-5" style={{ borderColor: tokens.line }}>
      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b pb-4" style={{ borderColor: tokens.lineSoft }}>
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg shrink-0" style={{ backgroundColor: credential.issuerColor, color: '#fff' }}>
            <Check size={13} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] uppercase tracking-[0.18em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>
              {credential.type} · W3C Verifiable Credential
            </div>
            <div className="mt-0.5 text-[16px] font-semibold leading-snug" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>
              {credential.title}
            </div>
            <div className="mt-1 text-[12px]" style={{ fontFamily: tokens.fontBody, color: tokens.inkSoft }}>
              Issued by <strong style={{ color: tokens.ink }}>{credential.issuer}</strong>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold shrink-0" style={{ backgroundColor: tokens.emeraldSoft, color: tokens.emerald, fontFamily: tokens.fontBody }}>
          <Check size={12} /> Verified
        </div>
      </div>

      {/* Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 pt-4">
        {credential.fields.map((f) => {
          const disclosed = isFieldDisclosed(credential.id, f.key);
          return (
            <FieldRow key={f.key} label={f.label} value={f.value} sensitive={f.sensitive} disclosed={disclosed} />
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-5 flex items-center justify-between border-t pt-3.5 text-[10.5px]" style={{ borderColor: tokens.lineSoft, fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.7 }}>
        <span className="flex items-center gap-1.5 truncate">
          <Hash size={10} /> {credential.issuerDID}
        </span>
        <span className="flex items-center gap-1.5 shrink-0 ml-3">
          <Activity size={10} /> signed · {credential.issuedOn}
        </span>
      </div>
    </div>
  );
}

function FieldRow({ label, value, sensitive, disclosed }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.16em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>
        {label}
      </div>
      <div className="mt-1.5 flex items-center gap-2">
        {sensitive && !disclosed ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px]" style={{ borderColor: tokens.line, backgroundColor: tokens.paperWarm, color: tokens.inkSoft, fontFamily: tokens.fontMono }}>
            <Lock size={10} /> Hidden by candidate (selective disclosure)
          </span>
        ) : (
          <>
            <span className="text-[15px] font-semibold" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>{value}</span>
            <span className="flex h-4 w-4 items-center justify-center rounded-full text-white" style={{ backgroundColor: tokens.emerald }}>
              <Check size={9} />
            </span>
          </>
        )}
      </div>
    </div>
  );
}