// ShieldLens Pay Address Lab — REAL AnomaPay SDK integration (Phase 1).
// Uses the official @anomaorg/anoma-app-sdk (v2.0.1) in the browser:
//   initSdk()               -> initializes the ARM WASM bindings
//   createUserKeyring()     -> temporary local keyring (never stored, never shown)
//   extractUserPublicKeys() -> public keys only
//   encodePayAddress()      -> shareable Pay Address string
//   isValidPayAddress()     -> SDK validation (length + CRC32 checksum)
//   decodePayAddress()      -> back to the four public components
// No wallet, no signing, no transaction, no network call except loading the
// same-origin WASM file that ships with this static site. The temporary
// keyring's secret material is discarded immediately after encoding; only
// the public Pay Address is displayed. DEMO ONLY: a generated address here
// is not backed up anywhere and must not receive real funds.
import {
  initSdk,
  createUserKeyring,
  extractUserPublicKeys,
  encodePayAddress,
  isValidPayAddress,
  decodePayAddress,
} from "@anomaorg/anoma-app-sdk";

const $ = (id) => document.getElementById(id);
let sdkReady = null;

function ensureSdk() {
  if (!sdkReady) sdkReady = initSdk();
  return sdkReady;
}

function setStatus(msg, ok) {
  const el = $("paStatus");
  el.textContent = msg;
  el.className = ok === true ? "hid" : ok === false ? "vis" : "muted";
}

function hexPrefix(bytes, n = 6) {
  return Array.from(bytes.slice(0, n), (b) => b.toString(16).padStart(2, "0")).join("") + "…";
}

function describeDecoded(keys) {
  const rows = [
    ["Authority public key", keys.authorityPublicKey, "Public identity of who may authorize spending. It is safe to share; the matching secret key is what must stay private."],
    ["Discovery public key", keys.discoveryPublicKey, "Helps the owner's app find incoming shielded resources. It does not reveal amounts to outsiders."],
    ["Encryption public key", keys.encryptionPublicKey, "Senders lock (encrypt) the new resource to this public key; only the owner's secret key can open it."],
    ["Nullifier key commitment", keys.nullifierKeyCommitment, "A fingerprint used to stop double-spending without naming the owner. It is not the secret nullifier key itself."],
  ];
  return rows
    .map(([label, bytes, why]) =>
      `<li><b>${label}</b> (${bytes.length} bytes, starts ${hexPrefix(bytes)})<br><span class="muted">${why}</span></li>`)
    .join("");
}

async function onGenerate() {
  setStatus("Initializing AnomaPay SDK (WASM)…");
  try {
    await ensureSdk();
    // Temporary keyring: secret material never leaves this function scope,
    // is never rendered, logged, or stored.
    const keyring = createUserKeyring();
    const payAddress = encodePayAddress(extractUserPublicKeys(keyring));
    $("paInput").value = payAddress;
    $("paResult").innerHTML =
      `<p class="hid">✅ DEMO Pay Address generated locally with the official SDK (${payAddress.length} characters).</p>` +
      `<p class="muted">This is a throwaway demo identity created in your browser just now. ` +
      `Its secret keys were discarded and are not backed up — do not send real funds to it. ` +
      `In the real AnomaPay app, the owner keeps the keyring safely and shares only this public address.</p>`;
    setStatus("Step 1 done. Next: tap 2 · Validate, then 3 · Decode + round-trip.", true);
  } catch (err) {
    setStatus("SDK failed to initialize: " + err.message, false);
  }
}

function readInput() {
  return $("paInput").value.trim();
}

async function onValidate() {
  const value = readInput();
  if (!value) {
    $("paResult").innerHTML = `<p class="vis">⚠ Input is empty. Generate a DEMO address first, or paste a Pay Address.</p>`;
    setStatus("Empty input rejected.", false);
    return;
  }
  try {
    await ensureSdk();
    const valid = isValidPayAddress(value);
    $("paResult").innerHTML = valid
      ? `<p class="hid">✅ Valid Pay Address according to the official SDK (structure + CRC32 checksum OK).</p>
         <p class="muted">Valid only means well-formed. It does not prove who owns it, that it has funds, or that sending to it is safe.</p>`
      : `<p class="vis">❌ Not a valid Pay Address according to the official SDK.</p>
         <p class="muted">It may be truncated, corrupted, or not a Pay Address at all. A single changed character breaks the checksum.</p>`;
    setStatus(valid ? "Step 2 done: valid. Next: tap 3 · Decode + round-trip." : "Step 2: invalid address.", valid);
  } catch (err) {
    setStatus("Validation error: " + err.message, false);
  }
}

async function onDecode() {
  const value = readInput();
  if (!value) {
    $("paResult").innerHTML = `<p class="vis">⚠ Input is empty. Nothing to decode.</p>`;
    setStatus("Empty input rejected.", false);
    return;
  }
  try {
    await ensureSdk();
    if (!isValidPayAddress(value)) {
      $("paResult").innerHTML = `<p class="vis">❌ Cannot decode: the SDK says this is not a valid Pay Address.</p>`;
      setStatus("Decode refused for invalid input.", false);
      return;
    }
    const keys = decodePayAddress(value);
    const roundTrip = encodePayAddress(keys) === value;
    $("paResult").innerHTML =
      `<p class="hid">🔍 Decoded with the official SDK. A Pay Address is just four public components plus a checksum:</p>` +
      `<ul>${describeDecoded(keys)}</ul>` +
      `<p class="muted">Re-encoding the decoded keys ${roundTrip ? "reproduces the exact same address ✅" : "did NOT reproduce the address ⚠"}. ` +
      `What anyone can read from a Pay Address: these public keys. What stays private: the secret keys, the owner's balance, ` +
      `and the amount/parties of shielded transfers. Sharing a Pay Address is meant to be safe — losing the secret keyring is not.</p>`;
    setStatus(roundTrip ? "Steps 3-4 done: decoded and round-trip matches exactly." : "Decode done, round-trip mismatch.", roundTrip);
  } catch (err) {
    setStatus("Decode error: " + err.message, false);
  }
}

$("paGenerate").onclick = onGenerate;
$("paValidate").onclick = onValidate;
$("paDecode").onclick = onDecode;
setStatus("SDK loads on first use. Nothing is sent to any server; the WASM file is served with this page.");
