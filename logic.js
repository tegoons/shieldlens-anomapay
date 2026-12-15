// ShieldLens core logic — pure functions, testable in Node and browser.
// Educational simulator of the AnomaPay shielded-pool model (docs.anoma.net).
// No wallet, no chain calls, no real funds.

function createState() {
  return {
    publicBalance: 1000,   // transparent ERC-20 in EVM wallet (demo units)
    shieldedBalance: 0,    // private resource inside the shielded pool
    receiverShielded: 0,   // receiver's private resource
    poolTotal: 0,          // aggregate pool balance — this part stays public
    log: [],
  };
}

function round2(n) { return Math.round(n * 100) / 100; }

function validAmount(state, amount, source) {
  if (!Number.isFinite(amount) || amount <= 0) return "Amount must be greater than 0.";
  if (amount > state[source]) return "Amount exceeds available balance (" + state[source] + ").";
  return null;
}

// Mint: EVM -> shielded pool. The deposit itself is visible on-chain;
// ownership inside the pool becomes private.
function mint(state, amount) {
  const err = validAmount(state, amount, "publicBalance");
  if (err) return { ok: false, error: err };
  state.publicBalance = round2(state.publicBalance - amount);
  state.shieldedBalance = round2(state.shieldedBalance + amount);
  state.poolTotal = round2(state.poolTotal + amount);
  state.log.push({ op: "mint", amount, publicView: "Deposit of " + amount + " into shielded pool (sender visible)", privateView: "New private resource encrypted to you" });
  return { ok: true };
}

// Transfer: shielded -> shielded. Amount and parties are not visible on-chain.
// If the resource is larger than the amount, a change-back resource is created.
function transfer(state, amount) {
  const err = validAmount(state, amount, "shieldedBalance");
  if (err) return { ok: false, error: err };
  const changeBack = round2(state.shieldedBalance - amount);
  state.shieldedBalance = changeBack;
  state.receiverShielded = round2(state.receiverShielded + amount);
  state.log.push({ op: "transfer", amount, publicView: "A shielded transfer happened (amount & parties hidden)", privateView: "Receiver got " + amount + (changeBack > 0 ? "; change-back resource of " + changeBack + " returned to you" : "") });
  return { ok: true, changeBack };
}

// Burn: shielded pool -> EVM wallet. Withdrawal amount/address become public again.
function burn(state, amount) {
  const err = validAmount(state, amount, "shieldedBalance");
  if (err) return { ok: false, error: err };
  state.shieldedBalance = round2(state.shieldedBalance - amount);
  state.publicBalance = round2(state.publicBalance + amount);
  state.poolTotal = round2(state.poolTotal - amount);
  state.log.push({ op: "burn", amount, publicView: "Withdrawal of " + amount + " to an EVM address (visible)", privateView: "Your shielded balance decreased privately" });
  return { ok: true };
}

// What a public block-explorer observer can learn, per payment mode.
function observerView(mode, tx) {
  if (mode === "public") {
    return [
      { label: "Sender address", value: tx.sender, visible: true },
      { label: "Receiver address", value: tx.receiver, visible: true },
      { label: "Amount", value: tx.amount + " " + tx.token, visible: true },
      { label: "Sender's remaining balance", value: "Anyone can look it up", visible: true },
      { label: "Payment history / counterparties", value: "Fully linkable forever", visible: true },
    ];
  }
  return [
    { label: "Sender address", value: "Hidden inside shielded pool", visible: false },
    { label: "Receiver address", value: "Hidden inside shielded pool", visible: false },
    { label: "Amount", value: "Hidden (ZK-proven, not revealed)", visible: false },
    { label: "Sender's remaining balance", value: "Private resource, known only to holder", visible: false },
    { label: "Aggregate pool balance", value: "Public — total only, not who owns what", visible: true },
  ];
}

// Exposure score 0..100 from habits. Higher = more exposed.
function exposureScore(habits) {
  const weights = {
    reuseAddress: 25,       // same address for salary, shopping, DeFi
    publicSalary: 25,       // paid to a public address
    doxxedEns: 15,          // ENS/social linked to main wallet
    exchangeKycSame: 15,     // KYC exchange deposits from main wallet
    publicDonations: 10,
    nftFlex: 10,
  };
  let score = 0;
  for (const k of Object.keys(weights)) if (habits[k]) score += weights[k];
  return Math.min(100, score);
}

function exposureBand(score) {
  if (score < 25) return "Low exposure";
  if (score < 55) return "Moderate exposure";
  if (score < 80) return "High exposure";
  return "Glass wallet — almost everything is linkable";
}

// Payroll: what leaks if a company pays salaries transparently vs shielded.
function payrollLeak(employees, mode) {
  const total = employees.reduce((s, e) => s + e.salary, 0);
  if (mode === "public") {
    return {
      total,
      leaks: employees.map(e => e.name + "'s salary (" + e.salary + ") is visible to every coworker and competitor"),
      summary: employees.length + " individual salaries public; company payroll total " + total + " inferable by anyone.",
    };
  }
  return {
    total,
    leaks: [],
    summary: "Each employee receives a shielded transfer; coworkers cannot see each other's pay. Only the aggregate pool balance is public.",
  };
}

const QUIZ = [
  { q: "In AnomaPay, what does 'mint' do?", options: ["Creates a new token", "Deposits ERC-20 tokens into the shielded pool", "Burns gas fees"], answer: 1, why: "Mint moves value EVM → shielded pool, creating a private resource encrypted to you." },
  { q: "During a shielded transfer, what can a block explorer see?", options: ["Sender, receiver and amount", "Only the amount", "That a transfer happened — amount and parties stay hidden"], answer: 2, why: "ZK proofs authorize the transfer without revealing amount or parties." },
  { q: "What part of the shielded pool stays public?", options: ["Who owns what", "The aggregate pool balance", "Every salary"], answer: 1, why: "Total pool balance is public; individual ownership inside is private." },
  { q: "Your shielded resource is 100 and you send 30. What happens to the 70?", options: ["It is burned", "A change-back resource returns it to you", "It goes to the receiver"], answer: 1, why: "AnomaPay automatically creates a change-back resource for the remainder." },
  { q: "Does AnomaPay require bridging to a separate privacy chain?", options: ["Yes, always", "No — it works on EVM chains you already use, incl. BNB Smart Chain", "Only on testnet"], answer: 1, why: "The Protocol Adapter anchors the shielded pool on each supported EVM chain." },
];

function gradeQuiz(answers) {
  let correct = 0;
  QUIZ.forEach((item, i) => { if (answers[i] === item.answer) correct++; });
  return { correct, total: QUIZ.length };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { createState, mint, transfer, burn, observerView, exposureScore, exposureBand, payrollLeak, QUIZ, gradeQuiz };
}
