import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { tokens } from '../../styles/tokens';
import { useWalletStore } from '../../stores/walletStore';

const Fingerprint = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2c0 .47 0 1.17-.02 2"/></svg>
);
const Upload = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="17 8 12 3 7 8"/>
    <line x1="12" x2="12" y1="3" y2="15"/>
  </svg>
);
const FileCheck = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/>
    <polyline points="14 2 14 8 20 8"/>
    <path d="m9 15 2 2 4-4"/>
  </svg>
);
const Sparkles = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>
  </svg>
);
const ChevronRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
);

export default function Dashboard() {
  const navigate = useNavigate();
  const { isLoggedIn, candidateName, logout, resumeUploaded, resumeFileName, setResumeUploaded, credentials } = useWalletStore();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    if (!isLoggedIn) navigate('/candidate/login');
  }, [isLoggedIn, navigate]);

  if (!isLoggedIn) return null;

  // Mock file upload — in production, this would actually parse the PDF
  const handleUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setResumeUploaded('Resume_Finance.pdf');
            navigate('/candidate/extract');
          }, 400);
          return 100;
        }
        return prev + 8;
      });
    }, 80);
  };

  return (
    <div style={{ backgroundColor: tokens.paperWarm, fontFamily: tokens.fontBody, minHeight: '100vh' }}>
      <div className="pointer-events-none fixed inset-0" style={{
        backgroundImage: `radial-gradient(${tokens.line} 1px, transparent 1px)`,
        backgroundSize: '24px 24px', opacity: 0.35,
      }} />

      {/* Top bar */}
      <div className="relative border-b" style={{ borderColor: tokens.line, backgroundColor: tokens.paper }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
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
              {candidateName.split(' ').map(n => n[0]).join('')}
            </div>
            <button onClick={() => { logout(); navigate('/'); }} className="text-[12px]" style={{ color: tokens.inkSoft }}>
              logout
            </button>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 py-12 md:py-16">
        <div className="text-[10px] uppercase tracking-[0.22em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>
          {credentials.length > 0 ? `Wallet · ${credentials.length} credentials` : 'Wallet · empty'}
        </div>
        <h1 className="mt-4 text-[40px] md:text-[56px] leading-[1] tracking-tight" style={{ fontFamily: tokens.fontDisplay, color: tokens.ink }}>
          Welcome, <span style={{ fontStyle: 'italic' }}>{candidateName.split(' ')[0]}</span>.
        </h1>
        <p className="mt-4 max-w-[560px] text-[15px] leading-[1.6]" style={{ color: tokens.inkSoft, opacity: 0.78 }}>
          Your wallet is empty. Upload your resume to extract claims, then we'll verify each one
          with the original issuer — IIT Bombay, CBSE, your past employers, the works.
        </p>

        {/* Upload card */}
        {!isUploading ? (
          <div className="mt-10 rounded-2xl border-2 border-dashed p-12 text-center transition-colors hover:border-solid" style={{ borderColor: tokens.line, backgroundColor: '#fff' }}>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl" style={{ backgroundColor: tokens.paperWarm, color: tokens.ink }}>
              <Upload size={28} />
            </div>
            <h3 className="mt-5 text-[22px] tracking-tight" style={{ fontFamily: tokens.fontDisplay, color: tokens.ink }}>
              Upload your resume
            </h3>
            <p className="mt-2 text-[13.5px]" style={{ color: tokens.inkSoft, opacity: 0.75 }}>
              PDF only · we extract claims and verify each one with the source
            </p>
            <button
              onClick={handleUpload}
              className="mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-[14px] font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: tokens.ink, color: tokens.paper, fontFamily: tokens.fontBody }}
            >
              <Sparkles size={14} />
              Use Resume_Finance.pdf
            </button>
            <div className="mt-4 text-[10.5px]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>
              demo · uses pre-loaded sample resume
            </div>
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border p-10" style={{ borderColor: tokens.line, backgroundColor: '#fff' }}>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: tokens.emeraldSoft, color: tokens.emerald }}>
                <FileCheck size={18} />
              </div>
              <div className="flex-1">
                <div className="text-[14px] font-semibold" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>
                  Resume_Finance.pdf
                </div>
                <div className="text-[11.5px]" style={{ color: tokens.inkSoft, opacity: 0.7 }}>
                  {uploadProgress < 100 ? `Uploading · ${uploadProgress}%` : 'Parsing claims with NLP…'}
                </div>
              </div>
              <span className="text-[10.5px] uppercase tracking-[0.16em]" style={{ fontFamily: tokens.fontMono, color: tokens.amber }}>
                {uploadProgress < 100 ? 'uploading' : 'parsing'}
              </span>
            </div>
            <div className="mt-5 h-1 w-full overflow-hidden rounded-full" style={{ backgroundColor: tokens.line }}>
              <div className="h-full transition-all duration-150" style={{ width: `${uploadProgress}%`, backgroundColor: tokens.emerald }} />
            </div>
          </div>
        )}

        {/* Pipeline preview */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-3">
          <PipelineStep num="01" title="Upload resume" desc="PDF parsed by our NLP engine to detect claims" active={!isUploading} />
          <PipelineStep num="02" title="Verify with issuers" desc="Each claim contacts its source: IIT Bombay, CBSE, employers" />
          <PipelineStep num="03" title="Share with HR" desc="One secure link · selective disclosure · no app needed" />
        </div>
      </div>
    </div>
  );
}

function PipelineStep({ num, title, desc, active }) {
  return (
    <div className="rounded-xl border p-4" style={{
      borderColor: active ? tokens.ink : tokens.line,
      backgroundColor: '#fff',
      borderWidth: active ? '1.5px' : '1px',
    }}>
      <div className="flex items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.18em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>
          {num}
        </span>
        {active && <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ backgroundColor: tokens.emerald }} />}
      </div>
      <h4 className="mt-2 text-[14px] font-semibold" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>
        {title}
      </h4>
      <p className="mt-1 text-[12px] leading-relaxed" style={{ color: tokens.inkSoft, opacity: 0.7 }}>
        {desc}
      </p>
    </div>
  );
}