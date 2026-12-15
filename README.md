# ShieldLens — See what your payment reveals

**One sentence:** ShieldLens is an interactive simulator that shows exactly what a stranger learns from your public onchain payment — and what stays private with an AnomaPay shielded transfer on BNB Chain.

**Why it matters:** On a public chain, paying rent also publishes your salary wallet, your balance, and your counterparty graph, forever. Most users never see that exposure until it hurts. The AnomaPay track asks to make onchain privacy *easier to use or understand* — ShieldLens attacks the "understand" half head-on, with a hands-on model of the real AnomaPay flow.

**Proof it works**
- Live demo: https://tegoons.github.io/shieldlens-anomapay/
- Video pitch: see `video/shieldlens-pitch.mp4` in this repo (also linked in the HackQuest submission)
- Screenshot: `docs/screenshot.png`
- Tests: `node test.js` → 10/10 unit tests; headless-browser E2E drives mint → transfer and asserts balances (shielded 180, receiver 120, pool 300) with zero console errors.

**How it uses the sponsor's tech:** The simulator faithfully models AnomaPay's documented mechanics — **mint** (EVM → shielded pool, private resource encrypted to you), **transfer** (shielded → shielded, ZK-proven, amount and parties hidden, automatic change-back resource), **burn** (shielded pool → EVM), the public aggregate pool balance vs private ownership, and gas abstraction. Sources: [AnomaPay introduction](https://docs.anoma.net/anoma-pay-introduction), [Transfers](https://docs.anoma.net/transfers). AnomaPay V1 is live on BNB Smart Chain among other EVM networks; no bridge to a separate privacy chain.

## What's inside (5 interactive modules)
1. **Public postcard vs shielded envelope** — type a payment, flip modes, read the exact block-explorer view a stranger gets.
2. **Shielded pool simulator** — mint / transfer / burn with live balances, change-back, and a public-view vs private-view log for every step.
3. **Payroll leak demo** — a 4-person team; public payroll exposes every salary, shielded payroll exposes none.
4. **"How glass is your wallet?"** — exposure score (0–100) from real habits, with fix order.
5. **60-second privacy check** — 5-question quiz with explanations.

## Run it
No build step, no dependencies, no wallet, no funds:
```bash
# any static server, or just open index.html
python3 -m http.server 8000
node test.js   # unit tests for the core logic
```

## Honest limitations
- Educational **simulator**, not a live AnomaPay integration: it models the documented flow locally and never connects a wallet or moves funds. That is deliberate — the track explicitly welcomes LLM-assisted and non-code entries that make privacy easier to understand, and a zero-risk simulator is the fastest way for a newcomer to *feel* the difference before shielding real assets.
- Exposure-score weights are heuristic teaching values, not a formal privacy metric.
- Built with LLM assistance, disclosed per track rules.

## Team
Solo builder: @tegoons (GitHub) · @Tegoonsz (X) · Telegram @Tegoons · Discord tegoons.
Entry for the BNB Chain Privacy Hackathon, AnomaPay track "Onchain Privacy Made Easy" (HackQuest).
