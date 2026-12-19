# ShieldLens — See what your payment reveals

**One sentence:** ShieldLens is an interactive simulator that shows exactly what a stranger learns from your public onchain payment — and what stays private with an AnomaPay shielded transfer on BNB Chain.

**Why it matters:** On a public chain, paying rent also publishes your salary wallet, your balance, and your counterparty graph, forever. Most users never see that exposure until it hurts. The AnomaPay track asks to make onchain privacy *easier to use or understand* — ShieldLens attacks the "understand" half head-on, with a hands-on model of the real AnomaPay flow.

**Proof it works**
- Live demo: https://tegoons.github.io/shieldlens-anomapay/
- Video pitch: see `video/shieldlens-pitch.mp4` in this repo (also linked in the HackQuest submission)
- Screenshot: `docs/screenshot.png`
- Tests: `node test.js` → 10/10 unit tests; headless-browser E2E drives mint → transfer and asserts balances (shielded 180, receiver 120, pool 300) with zero console errors.

**How it uses the sponsor's tech:** The simulator faithfully models AnomaPay's documented mechanics — **mint** (EVM → shielded pool, private resource encrypted to you), **transfer** (shielded → shielded, ZK-proven, amount and parties hidden, automatic change-back resource), **burn** (shielded pool → EVM), the public aggregate pool balance vs private ownership, and gas abstraction. Sources: [AnomaPay introduction](https://docs.anoma.net/anoma-pay-introduction), [Transfers](https://docs.anoma.net/transfers). AnomaPay V1 is live on BNB Smart Chain among other EVM networks; no bridge to a separate privacy chain.

## What's inside (5 simulator modules + 1 real SDK module)
1. **Public postcard vs shielded envelope** — type a payment, flip modes, read the exact block-explorer view a stranger gets.
2. **Shielded pool simulator** — mint / transfer / burn with live balances, change-back, and a public-view vs private-view log for every step.
3. **Payroll leak demo** — a 4-person team; public payroll exposes every salary, shielded payroll exposes none.
4. **"How glass is your wallet?"** — exposure score (0–100) from real habits, with fix order.
5. **60-second privacy check** — 5-question quiz with explanations.
6. **Pay Address Lab (real SDK)** — generate, validate, and decode a genuine AnomaPay Pay Address in the browser using the official `@anomaorg/anoma-app-sdk` v2.0.1 (`initSdk`, `createUserKeyring`, `encodePayAddress`, `isValidPayAddress`, `decodePayAddress`). DEMO only: the temporary keyring is created locally and discarded, never stored or shown; no wallet, signing, or transaction.

## Run it
The simulator needs no build step. The Pay Address Lab ships pre-bundled (`assets/js/payaddress.bundle.js` + same-origin WASM under `generated/`); rebuilding it needs Node ≥22:
```bash
python3 -m http.server 8000
node test.js              # 10/10 simulator unit tests
npm install --ignore-scripts && npm run build   # rebuild SDK bundle + copy WASM
npm test                  # simulator tests + 9/9 Pay Address SDK tests
```

## Honest limitations
- Modules 1–5 are an educational **simulator**: they model the documented AnomaPay flow locally and never connect a wallet or move funds. Module 6 is a **real SDK integration** limited to Pay Address generation/validation/decoding — it does not send, receive, mint, or burn real assets, and demo addresses must never receive funds.
- Exposure-score weights are heuristic teaching values, not a formal privacy metric.
- Built with LLM assistance, disclosed per track rules.

## Team
Solo builder: @tegoons (GitHub) · @Tegoonsz (X) · Telegram @Tegoons · Discord tegoons.
Entry for the BNB Chain Privacy Hackathon, AnomaPay track "Onchain Privacy Made Easy" (HackQuest).
