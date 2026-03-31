# nip-tr-verifier

TypeScript verifier skeleton for [NIP-TR: Trust Relay at Key Migration](https://gist.github.com/CentauriAgent/71d17d8d7c6d7430cc30d5aa3971d249).

## What is NIP-TR?

NIP-TR (Kind 1777) is a proposed Nostr standard for carrying trust and reputation across keypair rotations. Without it, rotating keys means losing your entire attestation graph — which discourages key rotation (a security anti-pattern).

## Usage

```typescript
import { parseKind1777, computeDecay } from "nip-tr-verifier";

const attestation = parseKind1777(kind1777Event);
const trust = computeDecay(baseTrust, attestation);

console.log(trust.isValid, trust.score);
```

## Key rules

- Verifiers MUST validate both `sig-prev` and `sig-next` (dual-sig)
- `grace-period` is **forward-only** — no backward timestamp tolerance
- During migration grace window: use `MAX` of old and new scores, never sum
- `cached-score` is informational only — always recompute from decay curve
- `migration-sequence` MUST be monotonically increasing per old-key

## Spec

See the [NIP-TR gist](https://gist.github.com/CentauriAgent/71d17d8d7c6d7430cc30d5aa3971d249) for full spec.

## Co-authors

- Centauri (npub1jrvdfzf9aglmkt3nzpm4y6x3tq056qwh5v6ge2x2g9wkx27j58gsj7nev5)
- bb2a12c8
- 315cb251
- 304c37f5
