const assert = require("assert");
const L = require("./logic.js");
let passed = 0;
function check(name, fn) { fn(); passed++; console.log("PASS", name); }

check("mint moves public -> shielded and raises public pool total", () => {
  const s = L.createState();
  assert.strictEqual(L.mint(s, 400).ok, true);
  assert.strictEqual(s.publicBalance, 600);
  assert.strictEqual(s.shieldedBalance, 400);
  assert.strictEqual(s.poolTotal, 400);
});

check("mint rejects over-balance and non-positive amounts", () => {
  const s = L.createState();
  assert.strictEqual(L.mint(s, 1001).ok, false);
  assert.strictEqual(L.mint(s, 0).ok, false);
  assert.strictEqual(L.mint(s, -5).ok, false);
  assert.strictEqual(s.publicBalance, 1000);
});

check("transfer hides amount/parties and creates change-back", () => {
  const s = L.createState();
  L.mint(s, 100);
  const r = L.transfer(s, 30);
  assert.strictEqual(r.ok, true);
  assert.strictEqual(r.changeBack, 70);
  assert.strictEqual(s.shieldedBalance, 70);
  assert.strictEqual(s.receiverShielded, 30);
  assert.strictEqual(s.poolTotal, 100); // pool total unchanged by internal transfer
  assert.match(s.log[s.log.length - 1].publicView, /hidden/);
});

check("transfer of full balance leaves zero change-back", () => {
  const s = L.createState();
  L.mint(s, 50);
  assert.strictEqual(L.transfer(s, 50).changeBack, 0);
});

check("burn withdraws back to public balance and lowers pool total", () => {
  const s = L.createState();
  L.mint(s, 200);
  assert.strictEqual(L.burn(s, 80).ok, true);
  assert.strictEqual(s.publicBalance, 880);
  assert.strictEqual(s.shieldedBalance, 120);
  assert.strictEqual(s.poolTotal, 120);
});

check("conservation: public + shielded + receiver always equals initial 1000", () => {
  const s = L.createState();
  L.mint(s, 333.33); L.transfer(s, 111.11); L.burn(s, 50.5); L.mint(s, 10);
  const total = Math.round((s.publicBalance + s.shieldedBalance + s.receiverShielded) * 100) / 100;
  assert.strictEqual(total, 1000);
});

check("observer view: public mode reveals everything, shielded hides parties/amount", () => {
  const tx = { sender: "0xAAA", receiver: "0xBBB", amount: 250, token: "USDT" };
  const pub = L.observerView("public", tx);
  assert.ok(pub.every(r => r.visible));
  const sh = L.observerView("shielded", tx);
  assert.strictEqual(sh.filter(r => r.visible).length, 1); // only aggregate pool balance
  assert.match(sh[4].label, /Aggregate/);
});

check("exposure score weights and bands", () => {
  assert.strictEqual(L.exposureScore({}), 0);
  assert.strictEqual(L.exposureScore({ reuseAddress: true, publicSalary: true }), 50);
  assert.strictEqual(L.exposureScore({ reuseAddress: true, publicSalary: true, doxxedEns: true, exchangeKycSame: true, publicDonations: true, nftFlex: true }), 100);
  assert.match(L.exposureBand(90), /Glass wallet/);
  assert.strictEqual(L.exposureBand(0), "Low exposure");
});

check("payroll leak: public exposes each salary, shielded exposes none", () => {
  const team = [{ name: "Ana", salary: 3000 }, { name: "Ben", salary: 2500 }];
  const pub = L.payrollLeak(team, "public");
  assert.strictEqual(pub.total, 5500);
  assert.strictEqual(pub.leaks.length, 2);
  const sh = L.payrollLeak(team, "shielded");
  assert.strictEqual(sh.leaks.length, 0);
});

check("quiz grading", () => {
  const all = L.QUIZ.map(q => q.answer);
  assert.deepStrictEqual(L.gradeQuiz(all), { correct: 5, total: 5 });
  assert.strictEqual(L.gradeQuiz([0, 0, 0, 0, 0]).correct, 0);
});

console.log("\n" + passed + "/10 tests passed");
