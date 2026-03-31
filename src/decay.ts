import { DecayFn, MigrationAttestation, TrustScore } from "./types.js";

export function computeDecay(
  baseTrust: number,
  attestation: MigrationAttestation,
  atTime?: number
): TrustScore {
  const now = atTime ?? Math.floor(Date.now() / 1000);
  const { issuedAt, attestExpiry, halflifeDays, floorScore, decayFn, gracePeriodSeconds } = attestation;

  // Hard expiry check (binary)
  if (now > attestExpiry) {
    return { score: 0, isValid: false, attestation, computedAt: now };
  }

  // Grace window (forward-only)
  const effectiveIssuedAt = issuedAt - gracePeriodSeconds;
  if (now < effectiveIssuedAt) {
    return { score: 0, isValid: false, attestation, computedAt: now };
  }

  const daysElapsed = (now - issuedAt) / 86400;

  let score: number;
  switch (decayFn) {
    case "exponential":
      // λ in range 0.0001-0.001/hr per spec recommendation
      score = baseTrust * Math.pow(0.5, daysElapsed / halflifeDays);
      break;
    case "linear":
      score = baseTrust * Math.max(0, 1 - daysElapsed / (halflifeDays * 2));
      break;
    case "step":
      score = daysElapsed < halflifeDays ? baseTrust : baseTrust * 0.5;
      break;
    default:
      score = baseTrust * Math.pow(0.5, daysElapsed / halflifeDays);
  }

  // Apply floor
  score = Math.max(score, floorScore);

  // During grace period: MAX of old and new score (no summing)
  // Caller is responsible for passing the right base trust

  return { score, isValid: true, attestation, computedAt: now };
}

/**
 * During migration grace window, use MAX of old-key and new-key scores.
 * MUST NOT sum scores.
 */
export function resolveMigrationScore(oldScore: number, newScore: number): number {
  return Math.max(oldScore, newScore);
}
