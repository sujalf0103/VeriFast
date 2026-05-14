import { useState, useEffect, useRef } from 'react';
import { tokens } from '../styles/tokens';

export default function AuditLog({ credentials, hiddenFieldsCount, replayKey }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const logRef = useRef(null);

  const buildLogs = () => {
    const logs = [
      { t: '00.00', text: '$ verifast verify --link sjf-x892-9d4a', kind: 'cmd' },
      { t: '00.12', text: 'Initializing verification session...', kind: 'info' },
      { t: '00.18', text: `Fetching W3C Verifiable Credential bundle...`, kind: 'info' },
      { t: '00.28', text: `→ ${credentials.length} credentials received · 1.8 KB`, kind: 'arrow' },
      { t: '00.41', text: 'Resolving issuer DIDs on Polygon registry...', kind: 'info' },
    ];

    let time = 0.58;
    credentials.forEach((cred, i) => {
      time += 0.15;
      const did = cred.issuerDID.split(':').slice(-1)[0].slice(0, 12);
      logs.push({ t: time.toFixed(2), text: `Verifying ${cred.issuer}...`, kind: 'info' });
      time += 0.08;
      logs.push({ t: time.toFixed(2), text: `  → did:${did}... signature valid ✓`, kind: 'success' });
    });

    time += 0.18;
    logs.push({ t: time.toFixed(2), text: 'Querying revocation status list 2021...', kind: 'info' });
    time += 0.17;
    logs.push({ t: time.toFixed(2), text: '→ Status: Clear · no credentials revoked', kind: 'arrow' });
    time += 0.16;
    logs.push({ t: time.toFixed(2), text: 'Applying selective disclosure mask...', kind: 'info' });
    time += 0.13;
    logs.push({ t: time.toFixed(2), text: `  → ${hiddenFieldsCount} sensitive fields hidden (zkBBS+ proof)`, kind: hiddenFieldsCount > 0 ? 'warn' : 'arrow' });
    time += 0.21;
    logs.push({ t: time.toFixed(2), text: 'Verifying composite proof integrity... OK', kind: 'success' });
    time += 0.27;
    logs.push({ t: time.toFixed(2), text: 'Audit hash anchored: 0x9a2f...c8e1', kind: 'info' });
    time += 0.18;
    logs.push({ t: time.toFixed(2), text: 'Success: zero PII stored on-chain.', kind: 'success' });
    time += 0.04;
    logs.push({ t: time.toFixed(2), text: '$ _', kind: 'cmd' });

    return logs;
  };

  const logs = buildLogs();

  useEffect(() => {
    setVisibleCount(0);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setVisibleCount(i);
      if (i >= logs.length) clearInterval(interval);
    }, 110);
    return () => clearInterval(interval);
  }, [replayKey, hiddenFieldsCount]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [visibleCount]);

  const colorFor = (kind) => {
    if (kind === 'success') return '#4ADE80';
    if (kind === 'warn') return '#FBBF24';
    if (kind === 'arrow') return '#94A3B8';
    if (kind === 'cmd') return '#E2E8F0';
    return '#CBD5E1';
  };

  return (
    <div className="overflow-hidden rounded-2xl" style={{ backgroundColor: tokens.ink, boxShadow: '0 10px 30px -10px rgba(10,15,28,0.4)' }}>
      <div className="flex items-center justify-between px-4 py-2.5" style={{ backgroundColor: '#06080F', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#FF5F57' }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#FEBC2E' }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#28C840' }} />
        </div>
        <span className="text-[10.5px] uppercase tracking-[0.16em]" style={{ fontFamily: tokens.fontMono, color: '#94A3B8' }}>audit · live</span>
        <span className="text-[10.5px]" style={{ fontFamily: tokens.fontMono, color: '#4ADE80' }}>● rec</span>
      </div>
      <div ref={logRef} className="max-h-[420px] overflow-y-auto px-4 py-3" style={{ fontFamily: tokens.fontMono, fontSize: '11px', lineHeight: 1.7 }}>
        {logs.slice(0, visibleCount).map((log, i) => (
          <div key={i} className="flex gap-3">
            <span style={{ color: '#475569' }}>{log.t}</span>
            <span style={{ color: colorFor(log.kind), flex: 1 }}>{log.text}</span>
          </div>
        ))}
        {visibleCount < logs.length && (
          <div className="flex gap-3">
            <span style={{ color: '#475569' }}>···</span>
            <span style={{ color: '#4ADE80' }}>
              <span className="inline-block h-2 w-1.5 animate-pulse" style={{ backgroundColor: '#4ADE80' }} />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}