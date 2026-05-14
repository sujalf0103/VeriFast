// The 8 resume claims we'll extract and verify for the demo.
// In production, these would come from an NLP parser running on the uploaded PDF.
// Each claim maps to a specific issuer that signs the verifiable credential.

export const RESUME_CLAIMS = [
  {
    id: 'iitb-btech',
    issuer: 'IIT Bombay',
    issuerType: 'University',
    issuerColor: '#7C1D1D',
    issuerDID: 'did:iitb:0x892f3c1a7e2b4a1c',
    type: 'Academic Credential',
    title: 'B.Tech, Metallurgical Engineering & Materials Science',
    fields: [
      { key: 'programme', label: 'Programme', value: 'Bachelor of Technology', sensitive: false },
      { key: 'duration', label: 'Duration', value: '2024 — 2028', sensitive: false },
      { key: 'cpi', label: 'CPI', value: '8.70 / 10.00', sensitive: true },
    ],
    issuedOn: '14 Jul 2024',
    issuanceTrail: 'Signed webhook · IITB Academic Office',
    verificationDelay: 1800,
    willFail: false,
  },
  {
    id: 'cbse-12',
    issuer: 'CBSE (via DigiLocker)',
    issuerType: 'Government Registry',
    issuerColor: '#1B4D3E',
    issuerDID: 'did:cbse:0xa3f8e2d1',
    type: 'Academic Credential',
    title: 'CBSE Class XII · Samata International School',
    fields: [
      { key: 'year', label: 'Year', value: '2024', sensitive: false },
      { key: 'percentage', label: 'Percentage', value: '97.20%', sensitive: true },
    ],
    issuedOn: '15 May 2024',
    issuanceTrail: 'DigiLocker · CBSE result registry',
    verificationDelay: 2200,
    willFail: false,
  },
  {
    id: 'jee-main',
    issuer: 'National Testing Agency',
    issuerType: 'Exam Body',
    issuerColor: '#1E3A8A',
    issuerDID: 'did:nta:0x5b7c9d2e',
    type: 'Exam Score',
    title: 'JEE Main 2024',
    fields: [
      { key: 'percentile', label: 'Percentile', value: '99.61', sensitive: false },
      { key: 'rank', label: 'AIR', value: '6,200', sensitive: true },
    ],
    issuedOn: '12 Apr 2024',
    issuanceTrail: 'NTA result API · DigiLocker',
    verificationDelay: 1500,
    willFail: false,
  },
  {
    id: 'vps-internship',
    issuer: 'VPs Food Products Pvt. Ltd.',
    issuerType: 'Private Employer',
    issuerColor: '#7A5C13',
    issuerDID: 'did:vps:0xc4e1a982',
    type: 'Work Experience',
    title: 'Business Operations & Finance Intern',
    fields: [
      { key: 'duration', label: 'Duration', value: 'Jun 2025 (1 month)', sensitive: false },
      { key: 'role', label: 'Role', value: 'Business Operations & Finance Intern', sensitive: false },
      { key: 'document', label: 'Document', value: 'Internship Certificate · Issued', sensitive: false },
    ],
    issuedOn: '30 Jun 2025',
    issuanceTrail: 'Signed webhook · VPs Food HR',
    verificationDelay: 2400,
    willFail: false,
  },
  {
    id: 'ideas-grant',
    issuer: 'Desai Sethi School of Entrepreneurship, IIT Bombay',
    issuerType: 'Institutional Program',
    issuerColor: '#4A1D8B',
    issuerDID: 'did:dsse:0xe9f12a44',
    type: 'Grant / Award',
    title: 'Ideas Program · Level 1 Grant for VeriFast',
    fields: [
      { key: 'amount', label: 'Grant amount', value: 'INR 1,00,000', sensitive: false },
      { key: 'date', label: 'Awarded', value: 'Dec 2025', sensitive: false },
      { key: 'role', label: 'Role', value: 'Venture Team Lead', sensitive: false },
    ],
    issuedOn: '08 Dec 2025',
    issuanceTrail: 'Signed webhook · DSSE program office',
    verificationDelay: 1700,
    willFail: false,
  },
  {
    id: 'mems-secretary',
    issuer: 'MEMS Council, IIT Bombay',
    issuerType: 'Institutional POR',
    issuerColor: '#0F4C3A',
    issuerDID: 'did:iitb-mems:0x77ab23',
    type: 'Position of Responsibility',
    title: 'Associate Secretary · MEMS Council',
    fields: [
      { key: 'tenure', label: 'Tenure', value: 'Jul 2025 — present', sensitive: false },
      { key: 'selection', label: 'Selection', value: '3 of 112 students', sensitive: false },
    ],
    issuedOn: '10 Jul 2025',
    issuanceTrail: 'Signed by MEMS faculty advisor',
    verificationDelay: 2800,
    willFail: true,
    failureReason: 'Issuer endpoint temporarily unreachable. Will retry after 24h.',
  },
  {
    id: 'equity-research',
    issuer: 'Finance Club, IIT Bombay',
    issuerType: 'Club / Organizer',
    issuerColor: '#8B2C2C',
    issuerDID: 'did:iitb-fc:0xb3c8d4',
    type: 'Project / Competition',
    title: 'Equity Research Competition · Polycab Analysis',
    fields: [
      { key: 'date', label: 'Date', value: 'Oct 2025', sensitive: false },
      { key: 'output', label: 'Output', value: 'DCF + Relative Valuation report', sensitive: false },
    ],
    issuedOn: '22 Oct 2025',
    issuanceTrail: 'Signed by Finance Club General Secretary',
    verificationDelay: 1900,
    willFail: false,
  },
  {
    id: 'renewathon',
    issuer: 'Energy Club, IIT Bombay',
    issuerType: 'Club / Organizer',
    issuerColor: '#0A5C5C',
    issuerDID: 'did:iitb-ec:0xf2a18c',
    type: 'Project / Competition',
    title: 'Renewathon · National Sustainability Challenge',
    fields: [
      { key: 'rank', label: 'Rank', value: 'Top 25 of 500+ teams', sensitive: false },
      { key: 'date', label: 'Date', value: 'Jan — Mar 2026', sensitive: false },
    ],
    issuedOn: '18 Mar 2026',
    issuanceTrail: 'Signed by Energy Club committee',
    verificationDelay: 2100,
    willFail: false,
  },
];

// Mock cryptographic signature generator for demo realism
export function generateMockSignature() {
  const chars = 'abcdef0123456789';
  let sig = 'eyJhbGciOiJFZERTQSIs';
  for (let i = 0; i < 88; i++) {
    sig += chars[Math.floor(Math.random() * chars.length)];
  }
  return sig;
}