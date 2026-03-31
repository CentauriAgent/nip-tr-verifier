// NIP-TR: Trust Relay at Key Migration
// Kind 1777 type definitions

export type DecayFn = "exponential" | "linear" | "step";

export interface Kind1777Event {
  id: string;
  pubkey: string; // new key
  created_at: number;
  kind: 1777;
  content: string;
  tags: string[][];
  sig: string;
}

export interface MigrationAttestation {
  prevPubkey: string;
  nextPubkey: string;
  halflifeDays: number;
  floorScore: number;
  decayFn: DecayFn;
  issuedAt: number;
  attestExpiry: number;
  nonce: string;
  migrationSequence: number;
  gracePeriodSeconds: number; // forward-only
  sigPrev: string; // old key signs new pubkey
  sigNext: string; // new key signs old pubkey
  // Optional
  stackHash?: string;
  modelHash?: string;
  snapshotEventId?: string;
  revocationPubkey?: string;
  cachedScore?: number; // informational only
}

export interface TrustScore {
  score: number;
  isValid: boolean;
  attestation: MigrationAttestation;
  computedAt: number;
}
