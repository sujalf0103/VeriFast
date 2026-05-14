import { tokens } from '../styles/tokens';
import { STAGES, STAGE_LABELS } from '../services/verificationService';

// Icon set — inline SVGs to avoid lucide import complexity
const Check = ({ size = 12, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || 'currentColor'} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const X = ({ size = 12, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || 'currentColor'} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
  </svg>
);
const Clock = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const Loader = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'spin 1s linear infinite' }}>
    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </svg>
);
const Hash = ({ size = 10 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>
  </svg>
);

export default function ClaimRow({ claim, stage = STAGES.PENDING, signature }) {
  const isPending = stage === STAGES.PENDING;
  const isInProgress = [STAGES.CONTACTING, STAGES.FETCHING, STAGES.SIGNING].includes(stage);
  const isVerified = stage === STAGES.VERIFIED;
  const isFailed = stage === STAGES.FAILED;

  // Determine left-border accent color and status pill style based on stage
  const getAccentColor = () => {
    if (isVerified) return tokens.emerald;
    if (isFailed) return tokens.ruby;
    if (isInProgress) return tokens.amber;
    return tokens.line;
  };

  const getStatusPill = () => {
    if (isPending) {
      return (
        <span className="flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px]"
          style={{ borderColor: tokens.line, fontFamily: tokens.fontMono, color: tokens.inkSoft, backgroundColor: '#fff' }}>
          <Clock size={11} />
          {STAGE_LABELS[STAGES.PENDING]}
        </span>
      );
    }
    if (isInProgress) {
      return (
        <span className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px]"
          style={{ fontFamily: tokens.fontMono, color: tokens.amber, backgroundColor: tokens.amberSoft }}>
          <Loader size={11} />
          {STAGE_LABELS[stage]}
        </span>
      );
    }
    if (isVerified) {
      return (
        <span className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-semibold"
          style={{ fontFamily: tokens.fontBody, color: '#fff', backgroundColor: tokens.emerald }}>
          <Check size={11} color="#fff" />
          Verified
        </span>
      );
    }
    if (isFailed) {
      return (
        <span className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-semibold"
          style={{ fontFamily: tokens.fontBody, color: '#fff', backgroundColor: tokens.ruby }}>
          <X size={11} color="#fff" />
          Failed
        </span>
      );
    }
  };

  return (
    <div
      className="relative overflow-hidden rounded-xl border transition-all duration-500"
      style={{
        borderColor: tokens.line,
        backgroundColor: isFailed ? tokens.rubySoft : '#fff',
        borderLeftWidth: '3px',
        borderLeftColor: getAccentColor(),
      }}
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          {/* Left: issuer badge + title */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span
                className="rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em]"
                style={{
                  backgroundColor: claim.issuerColor,
                  color: '#fff',
                  fontFamily: tokens.fontBody,
                }}
              >
                {claim.issuer}
              </span>
              <span
                className="text-[10px] uppercase tracking-[0.14em]"
                style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}
              >
                {claim.type}
              </span>
            </div>
            <h3
              className="mt-1.5 text-[14.5px] font-semibold leading-snug"
              style={{ fontFamily: tokens.fontBody, color: tokens.ink }}
            >
              {claim.title}
            </h3>
          </div>

          {/* Right: status pill */}
          <div className="shrink-0">{getStatusPill()}</div>
        </div>

        {/* Fields preview (only show when verified) */}
        {isVerified && (
          <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5">
            {claim.fields.map((f) => (
              <div key={f.key} className="flex items-center justify-between text-[11.5px]">
                <span style={{ fontFamily: tokens.fontBody, color: tokens.inkSoft, opacity: 0.65 }}>
                  {f.label}
                </span>
                <span className="font-medium" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>
                  {f.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Failure reason (only when failed) */}
        {isFailed && (
          <div className="mt-3 text-[11.5px]" style={{ fontFamily: tokens.fontBody, color: tokens.ruby }}>
            {claim.failureReason}
          </div>
        )}

        {/* Footer with DID + signature snippet (only when verified) */}
        {isVerified && signature && (
          <div
            className="mt-3 flex items-center justify-between border-t pt-2.5 text-[9.5px]"
            style={{
              borderColor: tokens.lineSoft,
              fontFamily: tokens.fontMono,
              color: tokens.inkSoft,
              opacity: 0.6,
            }}
          >
            <span className="flex items-center gap-1">
              <Hash size={9} />
              {claim.issuerDID}
            </span>
            <span className="truncate ml-3 max-w-[200px]">
              sig: {signature.slice(0, 18)}…
            </span>
          </div>
        )}
      </div>

      {/* Animated progress bar at bottom (during verification) */}
      {isInProgress && (
        <div className="h-0.5 w-full overflow-hidden" style={{ backgroundColor: tokens.line }}>
          <div
            className="h-full"
            style={{
              width: stage === STAGES.CONTACTING ? '33%' : stage === STAGES.FETCHING ? '66%' : '95%',
              backgroundColor: tokens.amber,
              transition: 'width 0.6s ease-out',
            }}
          />
        </div>
      )}
    </div>
  );
}