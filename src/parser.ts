import { Kind1777Event, MigrationAttestation } from "./types.js";

export function parseKind1777(event: Kind1777Event): MigrationAttestation {
  const tags = event.tags;
  const get = (name: string) => tags.find(t => t[0] === name);
  const require = (name: string) => {
    const t = get(name);
    if (!t) throw new Error(`Missing required tag: ${name}`);
    return t;
  };

  const decay = require("decay");
  const gracePeriodTag = get("grace-period");

  return {
    prevPubkey: require("prev")[1],
    nextPubkey: require("next")[1],
    halflifeDays: parseFloat(decay[1]),
    floorScore: parseFloat(decay[2]),
    decayFn: (get("decay-fn")?.[1] ?? "exponential") as any,
    issuedAt: parseInt(require("issued_at")[1]),
    attestExpiry: parseInt(require("attest-expiry")[1]),
    nonce: require("nonce")[1],
    migrationSequence: parseInt(require("migration-sequence")[1]),
    gracePeriodSeconds: gracePeriodTag ? parseInt(gracePeriodTag[1]) : 0,
    sigPrev: require("sig-prev")[1],
    sigNext: require("sig-next")[1],
    stackHash: get("stack-hash")?.[1],
    modelHash: get("model-hash")?.[1],
    snapshotEventId: get("snapshot")?.[1],
    revocationPubkey: get("revocation")?.[1],
    cachedScore: get("cached-score") ? parseFloat(get("cached-score")![1]) : undefined,
  };
}
