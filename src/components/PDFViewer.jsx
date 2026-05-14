import { tokens } from '../styles/tokens';

const FileText = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

const Download = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </svg>
);

export default function PDFViewer({ src, fileName, height = '100%' }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border" style={{ borderColor: tokens.line, backgroundColor: '#fff', height, minHeight: '500px' }}>
      <div className="flex items-center justify-between border-b px-4 py-2.5" style={{ borderColor: tokens.line, backgroundColor: tokens.paperWarm }}>
        <div className="flex items-center gap-2">
          <div style={{ color: tokens.ink }}><FileText size={14} /></div>
          <span className="text-[12px] font-medium" style={{ fontFamily: tokens.fontBody, color: tokens.ink }}>
            {fileName || 'Resume.pdf'}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] uppercase tracking-[0.16em]" style={{ fontFamily: tokens.fontMono, color: tokens.inkSoft, opacity: 0.55 }}>
            uploaded
          </span>
          <a href={src} download={fileName || 'resume.pdf'} className="flex items-center gap-1 rounded-md border px-2 py-1 text-[10.5px]" style={{ fontFamily: tokens.fontMono, borderColor: tokens.line, color: tokens.inkSoft, backgroundColor: '#fff' }}>
            <Download size={11} />
            download
          </a>
        </div>
      </div>
      <iframe src={`${src}#view=FitH&toolbar=0`} title="Resume PDF" className="flex-1 w-full" style={{ border: 'none', backgroundColor: '#525659' }} />
    </div>
  );
}