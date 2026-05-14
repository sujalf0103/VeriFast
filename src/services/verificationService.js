import { RESUME_CLAIMS, generateMockSignature } from '../data/claims';

// Mock verification service — simulates contacting each issuer's API.
// In production, swap these out for real fetch() calls to issuer endpoints.
// The UI doesn't care which it is — same Promise shape.

// Verification stages every credential moves through
export const STAGES = {
  PENDING: 'pending',           // queued, not started
  CONTACTING: 'contacting',     // reaching out to issuer
  FETCHING: 'fetching',         // got response, pulling record
  SIGNING: 'signing',           // wrapping into W3C VC, signing
  VERIFIED: 'verified',         // done, in wallet
  FAILED: 'failed',             // issuer unreachable / record not found
};

// Verify a single claim. Returns a Promise that resolves with the signed credential
// (or rejects with an error). The onStageChange callback fires as each stage completes
// so the UI can show live progress.
export async function verifyClaim(claim, onStageChange) {
  const totalDelay = claim.verificationDelay;
  const stageDuration = totalDelay / 3; // split delay across 3 stages

  // Stage 1: Contacting issuer
  onStageChange(STAGES.CONTACTING);
  await sleep(stageDuration);

  // Mock failure path
  if (claim.willFail) {
    onStageChange(STAGES.FAILED);
    return {
      success: false,
      claimId: claim.id,
      error: claim.failureReason || 'Verification failed',
    };
  }

  // Stage 2: Fetching record
  onStageChange(STAGES.FETCHING);
  await sleep(stageDuration);

  // Stage 3: Signing into W3C VC
  onStageChange(STAGES.SIGNING);
  await sleep(stageDuration);

  // Success — build the credential
  const credential = {
    id: claim.id,
    issuer: claim.issuer,
    issuerType: claim.issuerType,
    issuerColor: claim.issuerColor,
    issuerDID: claim.issuerDID,
    type: claim.type,
    title: claim.title,
    fields: claim.fields,
    issuedOn: claim.issuedOn,
    issuanceTrail: claim.issuanceTrail,
    signature: generateMockSignature(),
    verifiedAt: new Date().toISOString(),
  };

  onStageChange(STAGES.VERIFIED);
  return {
    success: true,
    claimId: claim.id,
    credential,
  };
}

// Verify all claims in parallel — each one runs independently so the UI shows
// staggered, realistic-looking progress instead of all-at-once magic.
export function verifyAllClaims(claims, onClaimUpdate) {
  return Promise.all(
    claims.map((claim) =>
      verifyClaim(claim, (stage) => onClaimUpdate(claim.id, stage))
    )
  );
}

// Tiny helper
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Returns all 8 mock claims — represents what an NLP parser would extract
// from the resume PDF
export function extractClaimsFromResume() {
  return RESUME_CLAIMS;
}

// Human-readable label for each stage (used in UI)
export const STAGE_LABELS = {
  [STAGES.PENDING]: 'Queued',
  [STAGES.CONTACTING]: 'Contacting issuer…',
  [STAGES.FETCHING]: 'Fetching signed record…',
  [STAGES.SIGNING]: 'Wrapping in W3C VC…',
  [STAGES.VERIFIED]: 'Verified',
  [STAGES.FAILED]: 'Verification failed',
};