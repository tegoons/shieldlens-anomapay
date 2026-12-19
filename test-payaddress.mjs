// Phase 1 tests: REAL @anomaorg/anoma-app-sdk Pay Address integration.
// No wallet, no signing, no transaction, no external network. The only
// fetch shimmed here reads the SDK's own WASM file from local disk, which
// is what a browser does same-origin on the static site.
import assert from "node:assert";
import fs from "node:fs";

const origFetch = globalThis.fetch;
let externalRequests = 0;
globalThis.fetch = async (url, ...rest) => {
  const s = String(url);
  if (s.endsWith(".wasm")) {
    const buf = fs.readFileSync(new URL(s).pathname);
    return new Response(buf, { headers: { "Content-Type": "application/wasm" } });
  }
  externalRequests++;
  return origFetch(url, ...rest);
};

const sdk = await import("@anomaorg/anoma-app-sdk");
let passed = 0;
const ok = (name) => { passed++; console.log("PASS", name); };

// 1. WASM initializes via the official initSdk()
await sdk.initSdk();
ok("WASM initSdk() initializes");

// 2. Generate a Pay Address with the official SDK
const keyring = sdk.createUserKeyring();
const payAddress = sdk.encodePayAddress(sdk.extractUserPublicKeys(keyring));
assert.equal(typeof payAddress, "string");
assert.ok(payAddress.length > 100, "pay address length");
ok(`generate Pay Address (${payAddress.length} chars, prefix ${payAddress.slice(0, 8)}…)`);

// 3. Generated address validates
assert.equal(sdk.isValidPayAddress(payAddress), true);
ok("generated address validates with isValidPayAddress");

// 4. Decode returns the four public components and round-trips
const decoded = sdk.decodePayAddress(payAddress);
assert.equal(decoded.authorityPublicKey.length, 33);
assert.equal(decoded.discoveryPublicKey.length, 33);
assert.equal(decoded.encryptionPublicKey.length, 33);
assert.equal(decoded.nullifierKeyCommitment.length, 32);
assert.equal(sdk.encodePayAddress(decoded), payAddress);
ok("decodePayAddress returns 33/33/33/32-byte components and re-encodes identically");

// 5. Empty input rejected
assert.equal(sdk.isValidPayAddress(""), false);
ok("empty input rejected");

// 6. Corrupted input rejected (single character flip breaks CRC32)
const corrupted = payAddress.slice(0, -1) + (payAddress.endsWith("1") ? "2" : "1");
assert.equal(sdk.isValidPayAddress(corrupted), false);
ok("corrupted address rejected");

// 7. Random input rejected
assert.equal(sdk.isValidPayAddress("hello world"), false);
assert.equal(sdk.isValidPayAddress("0x15084F08B5Fc627F01f69ADBa994651962ab9c18"), false);
ok("random / EVM-address input rejected");

// 8. No secret material in anything we print or return publicly:
// the Pay Address must not contain the keyring's secret keys.
const secretHexes = [
  keyring.authorityKeyPair, keyring.discoveryKeyPair,
  keyring.encryptionKeyPair, keyring.nullifierKeyPair,
].flatMap((kp) => Object.values(kp))
  .filter((v) => v instanceof Uint8Array)
  .map((v) => Buffer.from(v).toString("hex"));
for (const secret of secretHexes) {
  if (secret.length >= 32) assert.ok(!payAddress.includes(secret), "secret leaked into pay address");
}
ok("no secret key material present in the public Pay Address");

// 9. No external network requests during the whole flow
assert.equal(externalRequests, 0);
ok("zero external network requests");

console.log(`\n${passed}/9 Pay Address SDK tests passed`);
