// ShieldLens UI wiring. Logic lives in logic.js (unit-tested).
const $ = id => document.getElementById(id);
let mode = "public";

function renderObserver() {
  const tx = { sender: $("sender").value || "0xSender", receiver: $("receiver").value || "0xReceiver", amount: $("amount").value || 0, token: $("token").value };
  const rows = observerView(mode, tx);
  $("observerBody").innerHTML = rows.map(r =>
    `<tr><td>${r.label}</td><td>${r.value}</td><td class="${r.visible ? "vis" : "hid"}">${r.visible ? "👁 visible" : "🛡 hidden"}</td></tr>`).join("");
  $("modePublic").classList.toggle("on", mode === "public");
  $("modeShielded").classList.toggle("on", mode === "shielded");
  $("compareVerdict").textContent = mode === "public"
    ? "Verdict: a stranger now knows who paid whom, how much, and can follow both wallets forever."
    : "Verdict: a stranger learns only that the pool total exists. Amount, sender and receiver stay private — proven, not just promised.";
}
["sender", "receiver", "amount", "token"].forEach(id => $(id).addEventListener("input", renderObserver));
$("modePublic").onclick = () => { mode = "public"; renderObserver(); };
$("modeShielded").onclick = () => { mode = "shielded"; renderObserver(); };
renderObserver();

// --- Shielded pool simulator ---
let state = createState();
function renderSim(msg) {
  $("bPublic").textContent = state.publicBalance;
  $("bShielded").textContent = state.shieldedBalance;
  $("bReceiver").textContent = state.receiverShielded;
  $("bPool").textContent = state.poolTotal;
  $("simMsg").textContent = msg || "";
  $("log").innerHTML = state.log.slice().reverse().map(e =>
    `<li><b>${e.op.toUpperCase()} ${e.amount}</b><br>👁 Public view: ${e.publicView}<br>🛡 Private view: ${e.privateView}</li>`).join("");
}
function act(fn, okMsg) {
  const amt = parseFloat($("simAmount").value);
  const r = fn(state, amt);
  renderSim(r.ok ? okMsg(r) : "⚠ " + r.error);
}
$("btnMint").onclick = () => act(mint, () => "Shielded. The deposit is visible, your ownership inside the pool is not.");
$("btnTransfer").onclick = () => act(transfer, r => "Sent privately." + (r.changeBack > 0 ? " Change-back of " + r.changeBack + " returned to your shielded balance." : ""));
$("btnBurn").onclick = () => act(burn, () => "Withdrawn. This amount and address are public again — shield again before paying privately.");
$("btnReset").onclick = () => { state = createState(); renderSim("Reset to 1,000 demo USDT."); };
renderSim("Try: mint 300, transfer 120, burn 50.");

// --- Payroll ---
const team = [
  { name: "Ana (design)", salary: 3200 }, { name: "Ben (dev)", salary: 4100 },
  { name: "Citra (ops)", salary: 2600 }, { name: "Dimas (support)", salary: 2100 },
];
let payMode = "public";
function renderPayroll() {
  const r = payrollLeak(team, payMode);
  $("payPublic").classList.toggle("on", payMode === "public");
  $("payShielded").classList.toggle("on", payMode === "shielded");
  $("payrollOut").innerHTML =
    (r.leaks.length ? "<ul>" + r.leaks.map(l => `<li class="vis">👁 ${l}</li>`).join("") + "</ul>" : `<p class="hid">🛡 No individual salary is exposed.</p>`) +
    `<p class="muted">${r.summary}</p>`;
}
$("payPublic").onclick = () => { payMode = "public"; renderPayroll(); };
$("payShielded").onclick = () => { payMode = "shielded"; renderPayroll(); };
renderPayroll();

// --- Exposure calculator ---
const HABITS = [
  ["reuseAddress", "I reuse one address for salary, shopping and DeFi"],
  ["publicSalary", "My salary lands in a public wallet"],
  ["doxxedEns", "My ENS / socials point at my main wallet"],
  ["exchangeKycSame", "I deposit to a KYC exchange from my main wallet"],
  ["publicDonations", "I donate publicly from my main wallet"],
  ["nftFlex", "I flex NFTs held in my main wallet"],
];
$("habits").innerHTML = HABITS.map(([k, label]) =>
  `<label class="check"><input type="checkbox" data-habit="${k}"> ${label}</label>`).join("");
function renderScore() {
  const habits = {};
  document.querySelectorAll("[data-habit]").forEach(c => habits[c.dataset.habit] = c.checked);
  const score = exposureScore(habits);
  $("meterFill").style.width = score + "%";
  $("scoreOut").textContent = score + " / 100 — " + exposureBand(score);
  $("scoreTip").textContent = score >= 55
    ? "Fix order: receive salary into a shielded balance, pay from shielded, and stop reusing one public address for everything."
    : score >= 25 ? "Decent hygiene. Shielding payments closes the remaining linkability gap."
    : "Strong hygiene. A shielded balance keeps it that way as you transact more.";
}
document.querySelectorAll("[data-habit]").forEach(c => c.addEventListener("change", renderScore));
renderScore();

// --- Quiz ---
const answers = new Array(QUIZ.length).fill(-1);
$("quizOut").innerHTML = QUIZ.map((item, i) =>
  `<p><b>${i + 1}. ${item.q}</b></p>` +
  item.options.map((o, j) => `<button class="quiz-opt" data-q="${i}" data-o="${j}">${o}</button>`).join("") +
  `<p class="muted" id="why${i}"></p>`).join("");
document.querySelectorAll(".quiz-opt").forEach(btn => btn.onclick = () => {
  const i = +btn.dataset.q, j = +btn.dataset.o;
  answers[i] = j;
  document.querySelectorAll(`[data-q="${i}"]`).forEach(b => {
    b.classList.remove("right", "wrong");
    if (+b.dataset.o === QUIZ[i].answer) b.classList.add("right");
    else if (+b.dataset.o === j) b.classList.add("wrong");
  });
  $("why" + i).textContent = QUIZ[i].why;
  const g = gradeQuiz(answers);
  $("quizScore").textContent = answers.every(a => a >= 0)
    ? `Score: ${g.correct}/${g.total}` + (g.correct === g.total ? " — privacy native. 🛡" : " — scroll up and try the simulator, then retake.")
    : "";
});
