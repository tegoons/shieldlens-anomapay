var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res, err2) => function __init() {
  if (err2) throw err2[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err2 = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/@noble/hashes/esm/crypto.js
var crypto;
var init_crypto = __esm({
  "node_modules/@noble/hashes/esm/crypto.js"() {
    crypto = typeof globalThis === "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
  }
});

// node_modules/@noble/hashes/esm/utils.js
function isBytes(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
}
function anumber(n) {
  if (!Number.isSafeInteger(n) || n < 0)
    throw new Error("positive integer expected, got " + n);
}
function abytes(b, ...lengths2) {
  if (!isBytes(b))
    throw new Error("Uint8Array expected");
  if (lengths2.length > 0 && !lengths2.includes(b.length))
    throw new Error("Uint8Array expected of length " + lengths2 + ", got length=" + b.length);
}
function ahash(h) {
  if (typeof h !== "function" || typeof h.create !== "function")
    throw new Error("Hash should be wrapped by utils.createHasher");
  anumber(h.outputLen);
  anumber(h.blockLen);
}
function aexists(instance, checkFinished = true) {
  if (instance.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (checkFinished && instance.finished)
    throw new Error("Hash#digest() has already been called");
}
function aoutput(out, instance) {
  abytes(out);
  const min = instance.outputLen;
  if (out.length < min) {
    throw new Error("digestInto() expects output buffer of length at least " + min);
  }
}
function clean(...arrays) {
  for (let i = 0; i < arrays.length; i++) {
    arrays[i].fill(0);
  }
}
function createView(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
function rotr(word, shift) {
  return word << 32 - shift | word >>> shift;
}
function utf8ToBytes(str) {
  if (typeof str !== "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(str));
}
function toBytes(data) {
  if (typeof data === "string")
    data = utf8ToBytes(data);
  abytes(data);
  return data;
}
function createHasher(hashCons) {
  const hashC = (msg) => hashCons().update(toBytes(msg)).digest();
  const tmp = hashCons();
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.create = () => hashCons();
  return hashC;
}
function randomBytes(bytesLength = 32) {
  if (crypto && typeof crypto.getRandomValues === "function") {
    return crypto.getRandomValues(new Uint8Array(bytesLength));
  }
  if (crypto && typeof crypto.randomBytes === "function") {
    return Uint8Array.from(crypto.randomBytes(bytesLength));
  }
  throw new Error("crypto.getRandomValues must be defined");
}
var Hash;
var init_utils = __esm({
  "node_modules/@noble/hashes/esm/utils.js"() {
    init_crypto();
    Hash = class {
    };
  }
});

// node_modules/viem/_esm/utils/data/size.js
function size(value) {
  if (typeof value === "string" && value.startsWith("0x"))
    return Math.ceil((value.length - 2) / 2);
  return value.length;
}
var init_size = __esm({
  "node_modules/viem/_esm/utils/data/size.js"() {
  }
});

// node_modules/viem/_esm/errors/version.js
var version;
var init_version = __esm({
  "node_modules/viem/_esm/errors/version.js"() {
    version = "2.58.14";
  }
});

// node_modules/viem/_esm/errors/base.js
function walk(err2, fn) {
  if (fn?.(err2))
    return err2;
  if (err2 && typeof err2 === "object" && "cause" in err2 && err2.cause !== void 0)
    return walk(err2.cause, fn);
  return fn ? null : err2;
}
var errorConfig, BaseError;
var init_base = __esm({
  "node_modules/viem/_esm/errors/base.js"() {
    init_version();
    errorConfig = {
      getDocsUrl: ({ docsBaseUrl, docsPath = "", docsSlug }) => docsPath ? `${docsBaseUrl ?? "https://viem.sh"}${docsPath}${docsSlug ? `#${docsSlug}` : ""}` : void 0,
      version: `viem@${version}`
    };
    BaseError = class _BaseError extends Error {
      details;
      docsPath;
      metaMessages;
      shortMessage;
      version;
      name = "BaseError";
      constructor(shortMessage, args = {}) {
        const details = (() => {
          if (args.cause instanceof _BaseError)
            return args.cause.details;
          if (args.cause?.message)
            return args.cause.message;
          return args.details;
        })();
        const docsPath = (() => {
          if (args.cause instanceof _BaseError)
            return args.cause.docsPath || args.docsPath;
          return args.docsPath;
        })();
        const docsUrl = errorConfig.getDocsUrl?.({ ...args, docsPath });
        const message = [
          shortMessage || "An error occurred.",
          "",
          ...args.metaMessages ? [...args.metaMessages, ""] : [],
          ...docsUrl ? [`Docs: ${docsUrl}`] : [],
          ...details ? [`Details: ${details}`] : [],
          ...errorConfig.version ? [`Version: ${errorConfig.version}`] : []
        ].join("\n");
        super(message, args.cause ? { cause: args.cause } : void 0);
        this.details = details;
        this.docsPath = docsPath;
        this.metaMessages = args.metaMessages;
        this.name = args.name ?? this.name;
        this.shortMessage = shortMessage;
        this.version = version;
      }
      walk(fn) {
        return walk(this, fn);
      }
    };
  }
});

// node_modules/viem/_esm/errors/data.js
var SizeExceedsPaddingSizeError;
var init_data = __esm({
  "node_modules/viem/_esm/errors/data.js"() {
    init_base();
    SizeExceedsPaddingSizeError = class extends BaseError {
      constructor({ size: size2, targetSize, type }) {
        super(`${type.charAt(0).toUpperCase()}${type.slice(1).toLowerCase()} size (${size2}) exceeds padding size (${targetSize}).`, { name: "SizeExceedsPaddingSizeError" });
      }
    };
  }
});

// node_modules/viem/_esm/utils/data/pad.js
function pad(hexOrBytes, { dir, size: size2 = 32 } = {}) {
  if (typeof hexOrBytes === "string")
    return padHex(hexOrBytes, { dir, size: size2 });
  return padBytes(hexOrBytes, { dir, size: size2 });
}
function padHex(hex_, { dir, size: size2 = 32 } = {}) {
  if (size2 === null)
    return hex_;
  const hex = hex_.startsWith("0x") ? hex_.slice(2) : hex_.replace("0x", "");
  if (hex.length > size2 * 2)
    throw new SizeExceedsPaddingSizeError({
      size: Math.ceil(hex.length / 2),
      targetSize: size2,
      type: "hex"
    });
  return `0x${hex[dir === "right" ? "padEnd" : "padStart"](size2 * 2, "0")}`;
}
function padBytes(bytes, { dir, size: size2 = 32 } = {}) {
  if (size2 === null)
    return bytes;
  if (bytes.length > size2)
    throw new SizeExceedsPaddingSizeError({
      size: bytes.length,
      targetSize: size2,
      type: "bytes"
    });
  const paddedBytes = new Uint8Array(size2);
  if (Number.isSafeInteger(size2)) {
    if (bytes.length > 0)
      paddedBytes.set(bytes, dir === "right" ? 0 : size2 - bytes.length);
    return paddedBytes;
  }
  for (let i = 0; i < size2; i++) {
    const padEnd = dir === "right";
    paddedBytes[padEnd ? i : size2 - i - 1] = bytes[padEnd ? i : bytes.length - i - 1];
  }
  return paddedBytes;
}
var init_pad = __esm({
  "node_modules/viem/_esm/utils/data/pad.js"() {
    init_data();
  }
});

// node_modules/viem/_esm/errors/encoding.js
var SizeOverflowError;
var init_encoding = __esm({
  "node_modules/viem/_esm/errors/encoding.js"() {
    init_base();
    SizeOverflowError = class extends BaseError {
      constructor({ givenSize, maxSize }) {
        super(`Size cannot exceed ${maxSize} bytes. Given size: ${givenSize} bytes.`, { name: "SizeOverflowError" });
      }
    };
  }
});

// node_modules/viem/_esm/utils/encoding/fromHex.js
function assertSize(hexOrBytes, { size: size2 }) {
  if (size(hexOrBytes) > size2)
    throw new SizeOverflowError({
      givenSize: size(hexOrBytes),
      maxSize: size2
    });
}
var init_fromHex = __esm({
  "node_modules/viem/_esm/utils/encoding/fromHex.js"() {
    init_encoding();
    init_size();
  }
});

// node_modules/viem/_esm/utils/encoding/toBytes.js
function decodeHex(hex, size2) {
  const odd = hex.length & 1;
  const length = hex.length - 1 >> 1;
  const bytes = new Uint8Array(size2 || length);
  let i = 0;
  let j = 2;
  if (odd) {
    const code = hex.charCodeAt(j++);
    const nibble = code < 128 ? nibbles[code] : -1;
    if (nibble < 0)
      return void 0;
    bytes[i++] = nibble;
  }
  for (; i < length; i++) {
    const a = hex.charCodeAt(j++);
    const b = hex.charCodeAt(j++);
    const high = a < 128 ? nibbles[a] : -1;
    const low = b < 128 ? nibbles[b] : -1;
    if ((high | low) < 0)
      return void 0;
    bytes[i] = high << 4 | low;
  }
  return bytes;
}
function charCodeToBase16(char) {
  if (char >= charCodeMap.zero && char <= charCodeMap.nine)
    return char - charCodeMap.zero;
  if (char >= charCodeMap.A && char <= charCodeMap.F)
    return char - (charCodeMap.A - 10);
  if (char >= charCodeMap.a && char <= charCodeMap.f)
    return char - (charCodeMap.a - 10);
  return void 0;
}
function hexToBytes(hex, opts = {}) {
  const size2 = opts.size;
  if (typeof hex === "string" && hex.length >= 2 && (!size2 || Number.isSafeInteger(size2) && size2 > 0)) {
    if (size2)
      assertSize(hex, { size: size2 });
    const bytes2 = decodeHex(hex, size2);
    if (bytes2)
      return bytes2;
  }
  let hexString = hex.slice(2);
  if (hexString.length % 2)
    hexString = `0${hexString}`;
  if (opts.size) {
    assertSize(hex, { size: opts.size });
    hexString = hexString.padEnd(opts.size * 2, "0");
  }
  const length = hexString.length / 2;
  const bytes = new Uint8Array(length);
  for (let index = 0, j = 0; index < length; index++) {
    const nibbleLeft = charCodeToBase16(hexString.charCodeAt(j++));
    const nibbleRight = charCodeToBase16(hexString.charCodeAt(j++));
    if (nibbleLeft === void 0 || nibbleRight === void 0) {
      throw new BaseError(`Invalid byte sequence ("${hexString[j - 2]}${hexString[j - 1]}" in "${hexString}").`);
    }
    bytes[index] = nibbleLeft * 16 + nibbleRight;
  }
  return bytes;
}
function stringToBytes(value, opts = {}) {
  const bytes = (() => {
    if (typeof value === "string" && value.length <= 64) {
      const bytes2 = new Uint8Array(value.length);
      let i = 0;
      for (; i < value.length; i++) {
        const code = value.charCodeAt(i);
        if (code > 127)
          break;
        bytes2[i] = code;
      }
      if (i === value.length)
        return bytes2;
    }
    return encoder.encode(value);
  })();
  if (typeof opts.size === "number") {
    assertSize(bytes, { size: opts.size });
    return pad(bytes, { dir: "right", size: opts.size });
  }
  return bytes;
}
var encoder, nibbles, charCodeMap;
var init_toBytes = __esm({
  "node_modules/viem/_esm/utils/encoding/toBytes.js"() {
    init_base();
    init_pad();
    init_fromHex();
    encoder = /* @__PURE__ */ new TextEncoder();
    nibbles = /* @__PURE__ */ (() => {
      const table = new Int8Array(128).fill(-1);
      for (let i = 0; i < 10; i++)
        table[48 + i] = i;
      for (let i = 0; i < 6; i++)
        table[65 + i] = table[97 + i] = 10 + i;
      return table;
    })();
    charCodeMap = {
      zero: 48,
      nine: 57,
      A: 65,
      F: 70,
      a: 97,
      f: 102
    };
  }
});

// node_modules/@noble/hashes/esm/_md.js
function setBigUint64(view, byteOffset, value, isLE) {
  if (typeof view.setBigUint64 === "function")
    return view.setBigUint64(byteOffset, value, isLE);
  const _32n = BigInt(32);
  const _u32_max = BigInt(4294967295);
  const wh = Number(value >> _32n & _u32_max);
  const wl = Number(value & _u32_max);
  const h = isLE ? 4 : 0;
  const l = isLE ? 0 : 4;
  view.setUint32(byteOffset + h, wh, isLE);
  view.setUint32(byteOffset + l, wl, isLE);
}
function Chi(a, b, c) {
  return a & b ^ ~a & c;
}
function Maj(a, b, c) {
  return a & b ^ a & c ^ b & c;
}
var HashMD, SHA256_IV;
var init_md = __esm({
  "node_modules/@noble/hashes/esm/_md.js"() {
    init_utils();
    HashMD = class extends Hash {
      constructor(blockLen, outputLen, padOffset, isLE) {
        super();
        this.finished = false;
        this.length = 0;
        this.pos = 0;
        this.destroyed = false;
        this.blockLen = blockLen;
        this.outputLen = outputLen;
        this.padOffset = padOffset;
        this.isLE = isLE;
        this.buffer = new Uint8Array(blockLen);
        this.view = createView(this.buffer);
      }
      update(data) {
        aexists(this);
        data = toBytes(data);
        abytes(data);
        const { view, buffer, blockLen } = this;
        const len = data.length;
        for (let pos = 0; pos < len; ) {
          const take = Math.min(blockLen - this.pos, len - pos);
          if (take === blockLen) {
            const dataView = createView(data);
            for (; blockLen <= len - pos; pos += blockLen)
              this.process(dataView, pos);
            continue;
          }
          buffer.set(data.subarray(pos, pos + take), this.pos);
          this.pos += take;
          pos += take;
          if (this.pos === blockLen) {
            this.process(view, 0);
            this.pos = 0;
          }
        }
        this.length += data.length;
        this.roundClean();
        return this;
      }
      digestInto(out) {
        aexists(this);
        aoutput(out, this);
        this.finished = true;
        const { buffer, view, blockLen, isLE } = this;
        let { pos } = this;
        buffer[pos++] = 128;
        clean(this.buffer.subarray(pos));
        if (this.padOffset > blockLen - pos) {
          this.process(view, 0);
          pos = 0;
        }
        for (let i = pos; i < blockLen; i++)
          buffer[i] = 0;
        setBigUint64(view, blockLen - 8, BigInt(this.length * 8), isLE);
        this.process(view, 0);
        const oview = createView(out);
        const len = this.outputLen;
        if (len % 4)
          throw new Error("_sha2: outputLen should be aligned to 32bit");
        const outLen = len / 4;
        const state = this.get();
        if (outLen > state.length)
          throw new Error("_sha2: outputLen bigger than state");
        for (let i = 0; i < outLen; i++)
          oview.setUint32(4 * i, state[i], isLE);
      }
      digest() {
        const { buffer, outputLen } = this;
        this.digestInto(buffer);
        const res = buffer.slice(0, outputLen);
        this.destroy();
        return res;
      }
      _cloneInto(to) {
        to || (to = new this.constructor());
        to.set(...this.get());
        const { blockLen, buffer, length, finished, destroyed, pos } = this;
        to.destroyed = destroyed;
        to.finished = finished;
        to.length = length;
        to.pos = pos;
        if (length % blockLen)
          to.buffer.set(buffer);
        return to;
      }
      clone() {
        return this._cloneInto();
      }
    };
    SHA256_IV = /* @__PURE__ */ Uint32Array.from([
      1779033703,
      3144134277,
      1013904242,
      2773480762,
      1359893119,
      2600822924,
      528734635,
      1541459225
    ]);
  }
});

// node_modules/@noble/hashes/esm/sha2.js
var SHA256_K, SHA256_W, SHA256, sha256;
var init_sha2 = __esm({
  "node_modules/@noble/hashes/esm/sha2.js"() {
    init_md();
    init_utils();
    SHA256_K = /* @__PURE__ */ Uint32Array.from([
      1116352408,
      1899447441,
      3049323471,
      3921009573,
      961987163,
      1508970993,
      2453635748,
      2870763221,
      3624381080,
      310598401,
      607225278,
      1426881987,
      1925078388,
      2162078206,
      2614888103,
      3248222580,
      3835390401,
      4022224774,
      264347078,
      604807628,
      770255983,
      1249150122,
      1555081692,
      1996064986,
      2554220882,
      2821834349,
      2952996808,
      3210313671,
      3336571891,
      3584528711,
      113926993,
      338241895,
      666307205,
      773529912,
      1294757372,
      1396182291,
      1695183700,
      1986661051,
      2177026350,
      2456956037,
      2730485921,
      2820302411,
      3259730800,
      3345764771,
      3516065817,
      3600352804,
      4094571909,
      275423344,
      430227734,
      506948616,
      659060556,
      883997877,
      958139571,
      1322822218,
      1537002063,
      1747873779,
      1955562222,
      2024104815,
      2227730452,
      2361852424,
      2428436474,
      2756734187,
      3204031479,
      3329325298
    ]);
    SHA256_W = /* @__PURE__ */ new Uint32Array(64);
    SHA256 = class extends HashMD {
      constructor(outputLen = 32) {
        super(64, outputLen, 8, false);
        this.A = SHA256_IV[0] | 0;
        this.B = SHA256_IV[1] | 0;
        this.C = SHA256_IV[2] | 0;
        this.D = SHA256_IV[3] | 0;
        this.E = SHA256_IV[4] | 0;
        this.F = SHA256_IV[5] | 0;
        this.G = SHA256_IV[6] | 0;
        this.H = SHA256_IV[7] | 0;
      }
      get() {
        const { A, B, C: C2, D, E, F, G: G2, H } = this;
        return [A, B, C2, D, E, F, G2, H];
      }
      // prettier-ignore
      set(A, B, C2, D, E, F, G2, H) {
        this.A = A | 0;
        this.B = B | 0;
        this.C = C2 | 0;
        this.D = D | 0;
        this.E = E | 0;
        this.F = F | 0;
        this.G = G2 | 0;
        this.H = H | 0;
      }
      process(view, offset) {
        for (let i = 0; i < 16; i++, offset += 4)
          SHA256_W[i] = view.getUint32(offset, false);
        for (let i = 16; i < 64; i++) {
          const W15 = SHA256_W[i - 15];
          const W2 = SHA256_W[i - 2];
          const s0 = rotr(W15, 7) ^ rotr(W15, 18) ^ W15 >>> 3;
          const s1 = rotr(W2, 17) ^ rotr(W2, 19) ^ W2 >>> 10;
          SHA256_W[i] = s1 + SHA256_W[i - 7] + s0 + SHA256_W[i - 16] | 0;
        }
        let { A, B, C: C2, D, E, F, G: G2, H } = this;
        for (let i = 0; i < 64; i++) {
          const sigma1 = rotr(E, 6) ^ rotr(E, 11) ^ rotr(E, 25);
          const T1 = H + sigma1 + Chi(E, F, G2) + SHA256_K[i] + SHA256_W[i] | 0;
          const sigma0 = rotr(A, 2) ^ rotr(A, 13) ^ rotr(A, 22);
          const T2 = sigma0 + Maj(A, B, C2) | 0;
          H = G2;
          G2 = F;
          F = E;
          E = D + T1 | 0;
          D = C2;
          C2 = B;
          B = A;
          A = T1 + T2 | 0;
        }
        A = A + this.A | 0;
        B = B + this.B | 0;
        C2 = C2 + this.C | 0;
        D = D + this.D | 0;
        E = E + this.E | 0;
        F = F + this.F | 0;
        G2 = G2 + this.G | 0;
        H = H + this.H | 0;
        this.set(A, B, C2, D, E, F, G2, H);
      }
      roundClean() {
        clean(SHA256_W);
      }
      destroy() {
        this.set(0, 0, 0, 0, 0, 0, 0, 0);
        clean(this.buffer);
      }
    };
    sha256 = /* @__PURE__ */ createHasher(() => new SHA256());
  }
});

// node_modules/@noble/hashes/esm/hmac.js
var HMAC, hmac;
var init_hmac = __esm({
  "node_modules/@noble/hashes/esm/hmac.js"() {
    init_utils();
    HMAC = class extends Hash {
      constructor(hash, _key) {
        super();
        this.finished = false;
        this.destroyed = false;
        ahash(hash);
        const key = toBytes(_key);
        this.iHash = hash.create();
        if (typeof this.iHash.update !== "function")
          throw new Error("Expected instance of class which extends utils.Hash");
        this.blockLen = this.iHash.blockLen;
        this.outputLen = this.iHash.outputLen;
        const blockLen = this.blockLen;
        const pad2 = new Uint8Array(blockLen);
        pad2.set(key.length > blockLen ? hash.create().update(key).digest() : key);
        for (let i = 0; i < pad2.length; i++)
          pad2[i] ^= 54;
        this.iHash.update(pad2);
        this.oHash = hash.create();
        for (let i = 0; i < pad2.length; i++)
          pad2[i] ^= 54 ^ 92;
        this.oHash.update(pad2);
        clean(pad2);
      }
      update(buf) {
        aexists(this);
        this.iHash.update(buf);
        return this;
      }
      digestInto(out) {
        aexists(this);
        abytes(out, this.outputLen);
        this.finished = true;
        this.iHash.digestInto(out);
        this.oHash.update(out);
        this.oHash.digestInto(out);
        this.destroy();
      }
      digest() {
        const out = new Uint8Array(this.oHash.outputLen);
        this.digestInto(out);
        return out;
      }
      _cloneInto(to) {
        to || (to = Object.create(Object.getPrototypeOf(this), {}));
        const { oHash, iHash, finished, destroyed, blockLen, outputLen } = this;
        to = to;
        to.finished = finished;
        to.destroyed = destroyed;
        to.blockLen = blockLen;
        to.outputLen = outputLen;
        to.oHash = oHash._cloneInto(to.oHash);
        to.iHash = iHash._cloneInto(to.iHash);
        return to;
      }
      clone() {
        return this._cloneInto();
      }
      destroy() {
        this.destroyed = true;
        this.oHash.destroy();
        this.iHash.destroy();
      }
    };
    hmac = (hash, key, message) => new HMAC(hash, key).update(message).digest();
    hmac.create = (hash, key) => new HMAC(hash, key);
  }
});

// node_modules/crc-32/crc32.js
var require_crc32 = __commonJS({
  "node_modules/crc-32/crc32.js"(exports) {
    var CRC322;
    (function(factory) {
      if (typeof DO_NOT_EXPORT_CRC === "undefined") {
        if ("object" === typeof exports) {
          factory(exports);
        } else if ("function" === typeof define && define.amd) {
          define(function() {
            var module3 = {};
            factory(module3);
            return module3;
          });
        } else {
          factory(CRC322 = {});
        }
      } else {
        factory(CRC322 = {});
      }
    })(function(CRC323) {
      CRC323.version = "1.2.2";
      function signed_crc_table() {
        var c = 0, table = new Array(256);
        for (var n = 0; n != 256; ++n) {
          c = n;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          table[n] = c;
        }
        return typeof Int32Array !== "undefined" ? new Int32Array(table) : table;
      }
      var T0 = signed_crc_table();
      function slice_by_16_tables(T) {
        var c = 0, v = 0, n = 0, table = typeof Int32Array !== "undefined" ? new Int32Array(4096) : new Array(4096);
        for (n = 0; n != 256; ++n) table[n] = T[n];
        for (n = 0; n != 256; ++n) {
          v = T[n];
          for (c = 256 + n; c < 4096; c += 256) v = table[c] = v >>> 8 ^ T[v & 255];
        }
        var out = [];
        for (n = 1; n != 16; ++n) out[n - 1] = typeof Int32Array !== "undefined" ? table.subarray(n * 256, n * 256 + 256) : table.slice(n * 256, n * 256 + 256);
        return out;
      }
      var TT = slice_by_16_tables(T0);
      var T1 = TT[0], T2 = TT[1], T3 = TT[2], T4 = TT[3], T5 = TT[4];
      var T6 = TT[5], T7 = TT[6], T8 = TT[7], T9 = TT[8], Ta = TT[9];
      var Tb = TT[10], Tc = TT[11], Td = TT[12], Te = TT[13], Tf = TT[14];
      function crc32_bstr(bstr, seed) {
        var C2 = seed ^ -1;
        for (var i = 0, L3 = bstr.length; i < L3; ) C2 = C2 >>> 8 ^ T0[(C2 ^ bstr.charCodeAt(i++)) & 255];
        return ~C2;
      }
      function crc32_buf(B, seed) {
        var C2 = seed ^ -1, L3 = B.length - 15, i = 0;
        for (; i < L3; ) C2 = Tf[B[i++] ^ C2 & 255] ^ Te[B[i++] ^ C2 >> 8 & 255] ^ Td[B[i++] ^ C2 >> 16 & 255] ^ Tc[B[i++] ^ C2 >>> 24] ^ Tb[B[i++]] ^ Ta[B[i++]] ^ T9[B[i++]] ^ T8[B[i++]] ^ T7[B[i++]] ^ T6[B[i++]] ^ T5[B[i++]] ^ T4[B[i++]] ^ T3[B[i++]] ^ T2[B[i++]] ^ T1[B[i++]] ^ T0[B[i++]];
        L3 += 15;
        while (i < L3) C2 = C2 >>> 8 ^ T0[(C2 ^ B[i++]) & 255];
        return ~C2;
      }
      function crc32_str(str, seed) {
        var C2 = seed ^ -1;
        for (var i = 0, L3 = str.length, c = 0, d = 0; i < L3; ) {
          c = str.charCodeAt(i++);
          if (c < 128) {
            C2 = C2 >>> 8 ^ T0[(C2 ^ c) & 255];
          } else if (c < 2048) {
            C2 = C2 >>> 8 ^ T0[(C2 ^ (192 | c >> 6 & 31)) & 255];
            C2 = C2 >>> 8 ^ T0[(C2 ^ (128 | c & 63)) & 255];
          } else if (c >= 55296 && c < 57344) {
            c = (c & 1023) + 64;
            d = str.charCodeAt(i++) & 1023;
            C2 = C2 >>> 8 ^ T0[(C2 ^ (240 | c >> 8 & 7)) & 255];
            C2 = C2 >>> 8 ^ T0[(C2 ^ (128 | c >> 2 & 63)) & 255];
            C2 = C2 >>> 8 ^ T0[(C2 ^ (128 | d >> 6 & 15 | (c & 3) << 4)) & 255];
            C2 = C2 >>> 8 ^ T0[(C2 ^ (128 | d & 63)) & 255];
          } else {
            C2 = C2 >>> 8 ^ T0[(C2 ^ (224 | c >> 12 & 15)) & 255];
            C2 = C2 >>> 8 ^ T0[(C2 ^ (128 | c >> 6 & 63)) & 255];
            C2 = C2 >>> 8 ^ T0[(C2 ^ (128 | c & 63)) & 255];
          }
        }
        return ~C2;
      }
      CRC323.table = T0;
      CRC323.bstr = crc32_bstr;
      CRC323.buf = crc32_buf;
      CRC323.str = crc32_str;
    });
  }
});

// node_modules/@anomaorg/anoma-app-sdk/dist/primitives.js
init_utils();

// node_modules/@scure/base/lib/esm/index.js
function isBytes2(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
}
function abytes2(b, ...lengths2) {
  if (!isBytes2(b))
    throw new Error("Uint8Array expected");
  if (lengths2.length > 0 && !lengths2.includes(b.length))
    throw new Error("Uint8Array expected of length " + lengths2 + ", got length=" + b.length);
}
function isArrayOf(isString, arr) {
  if (!Array.isArray(arr))
    return false;
  if (arr.length === 0)
    return true;
  if (isString) {
    return arr.every((item) => typeof item === "string");
  } else {
    return arr.every((item) => Number.isSafeInteger(item));
  }
}
function astr(label, input) {
  if (typeof input !== "string")
    throw new Error(`${label}: string expected`);
  return true;
}
function anumber2(n) {
  if (!Number.isSafeInteger(n))
    throw new Error(`invalid integer: ${n}`);
}
function aArr(input) {
  if (!Array.isArray(input))
    throw new Error("array expected");
}
function astrArr(label, input) {
  if (!isArrayOf(true, input))
    throw new Error(`${label}: array of strings expected`);
}
function anumArr(label, input) {
  if (!isArrayOf(false, input))
    throw new Error(`${label}: array of numbers expected`);
}
// @__NO_SIDE_EFFECTS__
function chain(...args) {
  const id = (a) => a;
  const wrap = (a, b) => (c) => a(b(c));
  const encode = args.map((x) => x.encode).reduceRight(wrap, id);
  const decode = args.map((x) => x.decode).reduce(wrap, id);
  return { encode, decode };
}
// @__NO_SIDE_EFFECTS__
function alphabet(letters) {
  const lettersA = typeof letters === "string" ? letters.split("") : letters;
  const len = lettersA.length;
  astrArr("alphabet", lettersA);
  const indexes = new Map(lettersA.map((l, i) => [l, i]));
  return {
    encode: (digits) => {
      aArr(digits);
      return digits.map((i) => {
        if (!Number.isSafeInteger(i) || i < 0 || i >= len)
          throw new Error(`alphabet.encode: digit index outside alphabet "${i}". Allowed: ${letters}`);
        return lettersA[i];
      });
    },
    decode: (input) => {
      aArr(input);
      return input.map((letter) => {
        astr("alphabet.decode", letter);
        const i = indexes.get(letter);
        if (i === void 0)
          throw new Error(`Unknown letter: "${letter}". Allowed: ${letters}`);
        return i;
      });
    }
  };
}
// @__NO_SIDE_EFFECTS__
function join(separator = "") {
  astr("join", separator);
  return {
    encode: (from) => {
      astrArr("join.decode", from);
      return from.join(separator);
    },
    decode: (to) => {
      astr("join.decode", to);
      return to.split(separator);
    }
  };
}
// @__NO_SIDE_EFFECTS__
function padding(bits, chr = "=") {
  anumber2(bits);
  astr("padding", chr);
  return {
    encode(data) {
      astrArr("padding.encode", data);
      while (data.length * bits % 8)
        data.push(chr);
      return data;
    },
    decode(input) {
      astrArr("padding.decode", input);
      let end = input.length;
      if (end * bits % 8)
        throw new Error("padding: invalid, string should have whole number of bytes");
      for (; end > 0 && input[end - 1] === chr; end--) {
        const last = end - 1;
        const byte = last * bits;
        if (byte % 8 === 0)
          throw new Error("padding: invalid, string has too much padding");
      }
      return input.slice(0, end);
    }
  };
}
var gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
var radix2carry = /* @__NO_SIDE_EFFECTS__ */ (from, to) => from + (to - gcd(from, to));
var powers = /* @__PURE__ */ (() => {
  let res = [];
  for (let i = 0; i < 40; i++)
    res.push(2 ** i);
  return res;
})();
function convertRadix2(data, from, to, padding2) {
  aArr(data);
  if (from <= 0 || from > 32)
    throw new Error(`convertRadix2: wrong from=${from}`);
  if (to <= 0 || to > 32)
    throw new Error(`convertRadix2: wrong to=${to}`);
  if (/* @__PURE__ */ radix2carry(from, to) > 32) {
    throw new Error(`convertRadix2: carry overflow from=${from} to=${to} carryBits=${/* @__PURE__ */ radix2carry(from, to)}`);
  }
  let carry = 0;
  let pos = 0;
  const max = powers[from];
  const mask = powers[to] - 1;
  const res = [];
  for (const n of data) {
    anumber2(n);
    if (n >= max)
      throw new Error(`convertRadix2: invalid data word=${n} from=${from}`);
    carry = carry << from | n;
    if (pos + from > 32)
      throw new Error(`convertRadix2: carry overflow pos=${pos} from=${from}`);
    pos += from;
    for (; pos >= to; pos -= to)
      res.push((carry >> pos - to & mask) >>> 0);
    const pow = powers[pos];
    if (pow === void 0)
      throw new Error("invalid carry");
    carry &= pow - 1;
  }
  carry = carry << to - pos & mask;
  if (!padding2 && pos >= from)
    throw new Error("Excess padding");
  if (!padding2 && carry > 0)
    throw new Error(`Non-zero padding: ${carry}`);
  if (padding2 && pos > 0)
    res.push(carry >>> 0);
  return res;
}
// @__NO_SIDE_EFFECTS__
function radix2(bits, revPadding = false) {
  anumber2(bits);
  if (bits <= 0 || bits > 32)
    throw new Error("radix2: bits should be in (0..32]");
  if (/* @__PURE__ */ radix2carry(8, bits) > 32 || /* @__PURE__ */ radix2carry(bits, 8) > 32)
    throw new Error("radix2: carry overflow");
  return {
    encode: (bytes) => {
      if (!isBytes2(bytes))
        throw new Error("radix2.encode input should be Uint8Array");
      return convertRadix2(Array.from(bytes), 8, bits, !revPadding);
    },
    decode: (digits) => {
      anumArr("radix2.decode", digits);
      return Uint8Array.from(convertRadix2(digits, bits, 8, revPadding));
    }
  };
}
var hasBase64Builtin = /* @__PURE__ */ (() => typeof Uint8Array.from([]).toBase64 === "function" && typeof Uint8Array.fromBase64 === "function")();
var decodeBase64Builtin = (s, isUrl) => {
  astr("base64", s);
  const re = isUrl ? /^[A-Za-z0-9=_-]+$/ : /^[A-Za-z0-9=+/]+$/;
  const alphabet2 = isUrl ? "base64url" : "base64";
  if (s.length > 0 && !re.test(s))
    throw new Error("invalid base64");
  return Uint8Array.fromBase64(s, { alphabet: alphabet2, lastChunkHandling: "strict" });
};
var base64 = hasBase64Builtin ? {
  encode(b) {
    abytes2(b);
    return b.toBase64();
  },
  decode(s) {
    return decodeBase64Builtin(s, false);
  }
} : /* @__PURE__ */ chain(/* @__PURE__ */ radix2(6), /* @__PURE__ */ alphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), /* @__PURE__ */ padding(6), /* @__PURE__ */ join(""));

// node_modules/viem/_esm/index.js
init_toBytes();

// node_modules/@anomaorg/anoma-app-sdk/dist/primitives.js
function toBase64(bytes) {
  return base64.encode(bytes);
}
function fromHex(hexString) {
  return hexToBytes(hexString);
}
var generateRandomBytes = (size2 = 32) => randomBytes(size2);

// node_modules/@anomaorg/arm-bindings/bundled/dist/chunk-pbuEa-1d.js
var __defProp2 = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
  let target = {};
  for (var name in all) __defProp2(target, name, {
    get: all[name],
    enumerable: true
  });
  if (!no_symbols) __defProp2(target, Symbol.toStringTag, { value: "Module" });
  return target;
};

// node_modules/@ubjs/core/dist/esm/symbols.js
var destructorGuardSymbol = /* @__PURE__ */ Symbol.for("destructor");
var pointerLiteralSymbol = /* @__PURE__ */ Symbol.for("pointer");
var uniffiTypeNameSymbol = /* @__PURE__ */ Symbol.for("typeName");
var variantOrdinalSymbol = /* @__PURE__ */ Symbol.for("variant");

// node_modules/@ubjs/core/dist/esm/errors.js
var UniffiError = class extends Error {
  constructor(enumTypeName, variantName, message) {
    super(createErrorMessage(enumTypeName, variantName, message));
  }
  static instanceOf(obj) {
    return obj[uniffiTypeNameSymbol] !== void 0 && obj instanceof Error;
  }
};
function createErrorMessage(typeName, variantName, message) {
  const prefix = `${typeName}.${variantName}`;
  if (message) {
    return `${prefix}: ${message}`;
  } else {
    return prefix;
  }
}
var UniffiInternalError = /* @__PURE__ */ (() => {
  class NumberOverflow extends Error {
    constructor() {
      super("Cannot convert a large BigInt into a number");
    }
  }
  class DateTimeOverflow extends Error {
    constructor() {
      super("Date overflowed passed maximum number of ms passed the epoch");
    }
  }
  class BufferOverflow extends Error {
    constructor() {
      super("Reading the requested value would read past the end of the buffer");
    }
  }
  class IncompleteData extends Error {
    constructor() {
      super("The buffer still has data after lifting its containing value");
    }
  }
  class AbortError extends Error {
    constructor() {
      super("A Rust future was aborted");
      this.name = "AbortError";
    }
  }
  class UnexpectedEnumCase extends Error {
    constructor() {
      super("Raw enum value doesn't match any cases");
    }
  }
  class UnexpectedNullPointer extends Error {
    constructor() {
      super("Raw pointer value was null");
    }
  }
  class UnexpectedRustCallStatusCode extends Error {
    constructor() {
      super("Unexpected UniffiRustCallStatus code");
    }
  }
  class UnexpectedRustCallError extends Error {
    constructor() {
      super("CALL_ERROR but no errorClass specified");
    }
  }
  class UnexpectedStaleHandle extends Error {
    constructor() {
      super("The object is no longer in the handle map, likely because of a hot-reload");
    }
  }
  class ContractVersionMismatch extends Error {
    constructor(rustVersion, bindingsVersion) {
      super(`Incompatible versions of uniffi were used to build the JS (${bindingsVersion}) from the Rust (${rustVersion})`);
    }
  }
  class ApiChecksumMismatch extends Error {
    constructor(func) {
      super(`FFI function ${func} has a checksum mismatch; this may signify previously undetected incompatible Uniffi versions`);
    }
  }
  class RustPanic extends Error {
    constructor(message) {
      super(message);
    }
  }
  class Unimplemented extends Error {
    constructor(message) {
      super(message);
    }
  }
  return {
    ApiChecksumMismatch,
    NumberOverflow,
    DateTimeOverflow,
    BufferOverflow,
    ContractVersionMismatch,
    IncompleteData,
    AbortError,
    UnexpectedEnumCase,
    UnexpectedNullPointer,
    UnexpectedRustCallStatusCode,
    UnexpectedRustCallError,
    UnexpectedStaleHandle,
    RustPanic,
    Unimplemented
  };
})();

// node_modules/@ubjs/core/dist/esm/rust-call.js
var CALL_SUCCESS = 0;
var CALL_ERROR = 1;
var CALL_UNEXPECTED_ERROR = 2;
var CALL_CANCELLED = 3;
var emptyStringLifter = (bytes) => "An error occurred decoding a string";
var UniffiRustCaller = class {
  statusConstructor;
  constructor(statusConstructor) {
    this.statusConstructor = statusConstructor;
  }
  rustCall(caller, liftString = emptyStringLifter) {
    return this.makeRustCall(caller, liftString);
  }
  rustCallWithError(errorHandler, caller, liftString = emptyStringLifter) {
    return this.makeRustCall(caller, liftString, errorHandler);
  }
  createCallStatus() {
    return this.statusConstructor();
  }
  createErrorStatus(code, errorBuf) {
    const status = this.statusConstructor();
    status.code = code;
    status.errorBuf = errorBuf;
    return status;
  }
  makeRustCall(caller, liftString, errorHandler) {
    const callStatus = this.statusConstructor();
    let returnedVal = caller(callStatus);
    uniffiCheckCallStatus(callStatus, liftString, errorHandler);
    return returnedVal;
  }
};
function uniffiCheckCallStatus(callStatus, liftString, errorHandler) {
  switch (callStatus.code) {
    case CALL_SUCCESS:
      return;
    case CALL_ERROR: {
      const errorBuf = callStatus.errorBuf;
      if (errorBuf) {
        if (errorHandler) {
          throw errorHandler(errorBuf);
        }
      }
      throw new UniffiInternalError.UnexpectedRustCallError();
    }
    case CALL_UNEXPECTED_ERROR: {
      const errorBuf = callStatus.errorBuf;
      if (errorBuf) {
        if (errorBuf.byteLength > 0) {
          throw new UniffiInternalError.RustPanic(liftString(errorBuf));
        }
      }
      throw new UniffiInternalError.RustPanic("Rust panic");
    }
    case CALL_CANCELLED:
      throw new UniffiInternalError.AbortError();
    default:
      throw new UniffiInternalError.UnexpectedRustCallStatusCode();
  }
}

// node_modules/@ubjs/core/dist/esm/handle-map.js
var defaultUniffiHandle = BigInt("0");
var UniffiHandleMap = class {
  map = /* @__PURE__ */ new Map();
  // Foreign handles must be odd values per uniffi 0.30.x:
  // "Foreign handles are generated with a handle map that only generates odd values."
  // "Foreign handles must always have the lowest bit set"
  // "0 is an invalid value."
  currentHandle = BigInt(1);
  insert(value) {
    const handle = this.currentHandle;
    this.map.set(handle, value);
    this.currentHandle += BigInt(2);
    return handle;
  }
  get(handle) {
    const obj = this.map.get(handle);
    if (obj === void 0) {
      throw new UniffiInternalError.UnexpectedStaleHandle();
    }
    return obj;
  }
  /**
   * Creates a second handle pointing to the same object. Rust calls this (via
   * `CallbackInterfaceClone`) when it clones an Arc holding a foreign-implemented
   * trait object, so two Arc references can exist with independent lifetimes.
   *
   * This clones the *handle*, not the object itself. Both handles resolve to the
   * same JS object reference, and removing either handle does not affect the other.
   */
  clone(handle) {
    const obj = this.map.get(handle);
    if (obj === void 0) {
      throw new UniffiInternalError.UnexpectedStaleHandle();
    }
    return this.insert(obj);
  }
  remove(handle) {
    const obj = this.map.get(handle);
    if (obj !== void 0) {
      this.map.delete(handle);
    }
    return obj;
  }
  has(handle) {
    return this.map.has(handle);
  }
  get size() {
    return this.map.size;
  }
};

// node_modules/@ubjs/core/dist/esm/async-callbacks.js
var UNIFFI_FOREIGN_FUTURE_HANDLE_MAP = new UniffiHandleMap();

// node_modules/@ubjs/core/dist/esm/async-rust-call.js
var UNIFFI_RUST_FUTURE_RESOLVER_MAP = new UniffiHandleMap();

// node_modules/@ubjs/core/dist/esm/cursor.js
var Cursor = class _Cursor {
  dv;
  u8;
  start;
  end;
  pos;
  constructor(buffer, offset, length) {
    this.dv = new DataView(buffer, offset, length);
    this.u8 = new Uint8Array(buffer, offset, length);
    this.start = offset;
    this.end = offset + length;
    this.pos = 0;
  }
  static fromUint8Array(view) {
    return new _Cursor(view.buffer, view.byteOffset, view.byteLength);
  }
  remaining() {
    return this.end - this.start - this.pos;
  }
  skip(n) {
    this.boundsCheck(n);
    this.pos += n;
  }
  readU8() {
    this.boundsCheck(1);
    const v = this.dv.getUint8(this.pos);
    this.pos += 1;
    return v;
  }
  readI8() {
    this.boundsCheck(1);
    const v = this.dv.getInt8(this.pos);
    this.pos += 1;
    return v;
  }
  readU16() {
    this.boundsCheck(2);
    const v = this.dv.getUint16(this.pos);
    this.pos += 2;
    return v;
  }
  readI16() {
    this.boundsCheck(2);
    const v = this.dv.getInt16(this.pos);
    this.pos += 2;
    return v;
  }
  readU32() {
    this.boundsCheck(4);
    const v = this.dv.getUint32(this.pos);
    this.pos += 4;
    return v;
  }
  readI32() {
    this.boundsCheck(4);
    const v = this.dv.getInt32(this.pos);
    this.pos += 4;
    return v;
  }
  readU64() {
    this.boundsCheck(8);
    const v = this.dv.getBigUint64(this.pos);
    this.pos += 8;
    return v;
  }
  readI64() {
    this.boundsCheck(8);
    const v = this.dv.getBigInt64(this.pos);
    this.pos += 8;
    return v;
  }
  readF32() {
    this.boundsCheck(4);
    const v = this.dv.getFloat32(this.pos);
    this.pos += 4;
    return v;
  }
  readF64() {
    this.boundsCheck(8);
    const v = this.dv.getFloat64(this.pos);
    this.pos += 8;
    return v;
  }
  readBool() {
    return this.readU8() !== 0;
  }
  writeU8(v) {
    this.boundsCheck(1);
    this.dv.setUint8(this.pos, v);
    this.pos += 1;
  }
  writeI8(v) {
    this.boundsCheck(1);
    this.dv.setInt8(this.pos, v);
    this.pos += 1;
  }
  writeU16(v) {
    this.boundsCheck(2);
    this.dv.setUint16(this.pos, v);
    this.pos += 2;
  }
  writeI16(v) {
    this.boundsCheck(2);
    this.dv.setInt16(this.pos, v);
    this.pos += 2;
  }
  writeU32(v) {
    this.boundsCheck(4);
    this.dv.setUint32(this.pos, v);
    this.pos += 4;
  }
  writeI32(v) {
    this.boundsCheck(4);
    this.dv.setInt32(this.pos, v);
    this.pos += 4;
  }
  writeU64(v) {
    this.boundsCheck(8);
    this.dv.setBigUint64(this.pos, v);
    this.pos += 8;
  }
  writeI64(v) {
    this.boundsCheck(8);
    this.dv.setBigInt64(this.pos, v);
    this.pos += 8;
  }
  writeF32(v) {
    this.boundsCheck(4);
    this.dv.setFloat32(this.pos, v);
    this.pos += 4;
  }
  writeF64(v) {
    this.boundsCheck(8);
    this.dv.setFloat64(this.pos, v);
    this.pos += 8;
  }
  writeBool(v) {
    this.writeU8(v ? 1 : 0);
  }
  readBytes(len) {
    this.boundsCheck(len);
    const start = this.start + this.pos;
    const out = new Uint8Array(this.u8.buffer.slice(start, start + len));
    this.pos += len;
    return out;
  }
  readArrayBuffer(len) {
    this.boundsCheck(len);
    const start = this.start + this.pos;
    const out = this.u8.buffer.slice(start, start + len);
    this.pos += len;
    return out;
  }
  writeBytes(src) {
    this.boundsCheck(src.byteLength);
    this.u8.set(src, this.pos);
    this.pos += src.byteLength;
  }
  boundsCheck(n) {
    if (this.pos + n > this.end - this.start) {
      throw new UniffiInternalError.BufferOverflow();
    }
  }
};

// node_modules/@ubjs/core/dist/esm/ffi-converters.js
var AbstractFfiConverterByteArray = class {
  lift(value) {
    const c = Cursor.fromUint8Array(value);
    return this.readFromCursor(c);
  }
  lower(value, alloc) {
    const view = alloc(this.allocationSize(value));
    const c = Cursor.fromUint8Array(view);
    this.writeIntoCursor(value, c);
    return view;
  }
};
function makePrimitive(read, write, byteSize) {
  return {
    lift: (v) => v,
    lower: (v, _alloc) => v,
    allocationSize: (_v) => byteSize,
    readFromCursor: read,
    writeIntoCursor: write
  };
}
var FfiConverterInt8 = makePrimitive((c) => c.readI8(), (v, c) => c.writeI8(v), 1);
var FfiConverterInt16 = makePrimitive((c) => c.readI16(), (v, c) => c.writeI16(v), 2);
var FfiConverterInt32 = makePrimitive((c) => c.readI32(), (v, c) => c.writeI32(v), 4);
var FfiConverterInt64 = makePrimitive((c) => c.readI64(), (v, c) => c.writeI64(v), 8);
var FfiConverterFloat32 = makePrimitive((c) => c.readF32(), (v, c) => c.writeF32(v), 4);
var FfiConverterFloat64 = makePrimitive((c) => c.readF64(), (v, c) => c.writeF64(v), 8);
var FfiConverterUInt8 = makePrimitive((c) => c.readU8(), (v, c) => c.writeU8(v), 1);
var FfiConverterUInt16 = makePrimitive((c) => c.readU16(), (v, c) => c.writeU16(v), 2);
var FfiConverterUInt32 = makePrimitive((c) => c.readU32(), (v, c) => c.writeU32(v), 4);
var FfiConverterUInt64 = makePrimitive((c) => c.readU64(), (v, c) => c.writeU64(v), 8);
var FfiConverterBool = /* @__PURE__ */ (() => {
  const read = (c) => c.readBool();
  const write = (v, c) => c.writeBool(v);
  return {
    lift: (n) => !!n,
    lower: (b, _alloc) => b ? 1 : 0,
    allocationSize: (_v) => 1,
    readFromCursor: read,
    writeIntoCursor: write
  };
})();
var FfiConverterDuration = (() => {
  const msPerSecBigInt = BigInt("1000");
  const nanosPerMs = 1e6;
  class FFIConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      const secsBigInt = c.readU64();
      const nanos = c.readU32();
      const ms = Number(secsBigInt * msPerSecBigInt);
      if (ms === Number.POSITIVE_INFINITY || ms === Number.NEGATIVE_INFINITY) {
        throw new UniffiInternalError.NumberOverflow();
      }
      return ms + nanos / nanosPerMs;
    }
    writeIntoCursor(value, c) {
      const ms = value.valueOf();
      const secsBigInt = BigInt(Math.trunc(ms)) / msPerSecBigInt;
      const remainingNanos = ms % 1e3 * nanosPerMs;
      c.writeU64(secsBigInt);
      c.writeU32(remainingNanos);
    }
    allocationSize(_value) {
      return 12;
    }
  }
  return new FFIConverter();
})();
var FfiConverterTimestamp = (() => {
  const msPerSecBigInt = BigInt("1000");
  const nanosPerMs = 1e6;
  const msPerSec = 1e3;
  function safeDate(ms) {
    if (Math.abs(ms) > 864e13) {
      throw new UniffiInternalError.DateTimeOverflow();
    }
    return new Date(ms);
  }
  class FFIConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      const secsBigInt = c.readI64();
      const nanos = c.readU32();
      const ms = Number(secsBigInt * msPerSecBigInt);
      if (ms >= 0) {
        return safeDate(ms + nanos / nanosPerMs);
      } else {
        return safeDate(ms - nanos / nanosPerMs);
      }
    }
    writeIntoCursor(value, c) {
      const ms = value.valueOf();
      const secsBigInt = BigInt(Math.trunc(ms / msPerSec));
      const remainingNanos = Math.abs(ms % msPerSec * nanosPerMs);
      c.writeI64(secsBigInt);
      c.writeU32(remainingNanos);
    }
    allocationSize(_value) {
      return 12;
    }
  }
  return new FFIConverter();
})();
var FfiConverterArray = class extends AbstractFfiConverterByteArray {
  itemConverter;
  constructor(itemConverter) {
    super();
    this.itemConverter = itemConverter;
  }
  readFromCursor(c) {
    const size2 = c.readI32();
    const array = new Array(size2);
    for (let i = 0; i < size2; i++) {
      array[i] = this.itemConverter.readFromCursor(c);
    }
    return array;
  }
  writeIntoCursor(array, c) {
    c.writeI32(array.length);
    for (const item of array) {
      this.itemConverter.writeIntoCursor(item, c);
    }
  }
  allocationSize(array) {
    let size2 = 4;
    for (const item of array) {
      size2 += this.itemConverter.allocationSize(item);
    }
    return size2;
  }
};
var FfiConverterArrayBuffer = (() => {
  class FFIConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      const length = c.readI32();
      return c.readArrayBuffer(length);
    }
    writeIntoCursor(value, c) {
      c.writeI32(value.byteLength);
      c.writeBytes(new Uint8Array(value));
    }
    allocationSize(value) {
      return 4 + value.byteLength;
    }
  }
  return new FFIConverter();
})();
var FfiConverterUint8Array = (() => {
  class FFIConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      const length = c.readI32();
      return c.readBytes(length);
    }
    writeIntoCursor(value, c) {
      c.writeI32(value.byteLength);
      c.writeBytes(value);
    }
    allocationSize(value) {
      return 4 + value.byteLength;
    }
  }
  return new FFIConverter();
})();
function uniffiCreateFfiConverterString(converter) {
  class FFIConverter {
    lift(value) {
      return converter.bytesToString(value);
    }
    lower(value, _alloc) {
      return converter.stringToBytes(value);
    }
    readFromCursor(c) {
      const length = c.readI32();
      if (converter.readStringFromBuffer) {
        const buf = { arrayBuffer: c.u8.buffer };
        const offset = c.start + c.pos;
        c.pos += length;
        return converter.readStringFromBuffer(buf, offset, length);
      }
      const bytes = c.readBytes(length);
      return converter.bytesToString(bytes);
    }
    writeIntoCursor(value, c) {
      if (converter.writeStringIntoBuffer) {
        const lengthPos = c.pos;
        c.pos += 4;
        const dataOffset = c.start + c.pos;
        const buf = { arrayBuffer: c.u8.buffer };
        const bytesWritten = converter.writeStringIntoBuffer(value, buf, dataOffset);
        c.dv.setInt32(lengthPos, bytesWritten);
        c.pos += bytesWritten;
        return;
      }
      const bytes = converter.stringToBytes(value);
      c.writeI32(bytes.byteLength);
      c.writeBytes(bytes);
    }
    allocationSize(value) {
      return 4 + converter.stringByteLength(value);
    }
  }
  return new FFIConverter();
}

// node_modules/@ubjs/core/dist/esm/objects.js
var UniffiAbstractObject = class {
  /**
   * A convenience method to use this object, then destroy it after its use.
   * @param block
   * @returns
   */
  uniffiUse(block) {
    const v = block(this);
    this.uniffiDestroy();
    return v;
  }
};
var pointerConverter = FfiConverterUInt64;
var dummyPointer = BigInt("0");
var FfiConverterObject = class {
  factory;
  constructor(factory) {
    this.factory = factory;
  }
  lift(value) {
    return this.factory.create(value);
  }
  lower(value, _alloc) {
    return this.lowerHandle(value);
  }
  readFromCursor(c) {
    return this.lift(pointerConverter.readFromCursor(c));
  }
  writeIntoCursor(value, c) {
    pointerConverter.writeIntoCursor(this.lowerHandle(value), c);
  }
  lowerHandle(value) {
    if (this.factory.isConcreteType(value)) {
      return this.factory.clonePointer(value);
    } else {
      throw new Error("Cannot lower this object to a pointer");
    }
  }
  allocationSize(value) {
    return pointerConverter.allocationSize(dummyPointer);
  }
};

// node_modules/@ubjs/core/dist/esm/records.js
var uniffiCreateRecord = (defaults) => {
  return (partial) => Object.freeze({ ...defaults(), ...partial });
};

// node_modules/@anomaorg/arm-bindings/bundled/dist/index.js
var wasm_bindgen_exports = /* @__PURE__ */ __exportAll({
  RustCallStatus: () => RustCallStatus,
  default: () => __wbg_init,
  initSync: () => initSync,
  ubrn_ffi_arm_bindings_uniffi_contract_version: () => ubrn_ffi_arm_bindings_uniffi_contract_version,
  ubrn_uniffi_arm_bindings_checksum_constructor_actiontree_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_actiontree_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_authoritysignature_from_bytes: () => ubrn_uniffi_arm_bindings_checksum_constructor_authoritysignature_from_bytes,
  ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_from_bytes: () => ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_from_bytes,
  ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_hex: () => ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_hex,
  ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_signing_key: () => ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_signing_key,
  ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_encrypt: () => ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_encrypt,
  ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_bytes: () => ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_bytes,
  ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_words: () => ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_words,
  ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_bytes: () => ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_bytes,
  ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_hex: () => ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_hex,
  ubrn_uniffi_arm_bindings_checksum_constructor_digest_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_digest_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_digest_zero: () => ubrn_uniffi_arm_bindings_checksum_constructor_digest_zero,
  ubrn_uniffi_arm_bindings_checksum_constructor_keypair_decode: () => ubrn_uniffi_arm_bindings_checksum_constructor_keypair_decode,
  ubrn_uniffi_arm_bindings_checksum_constructor_keypair_deserialize: () => ubrn_uniffi_arm_bindings_checksum_constructor_keypair_deserialize,
  ubrn_uniffi_arm_bindings_checksum_constructor_keypair_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_keypair_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_keypair_random: () => ubrn_uniffi_arm_bindings_checksum_constructor_keypair_random,
  ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_from_base64: () => ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_from_base64,
  ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_zero: () => ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_zero,
  ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_from_base64: () => ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_from_base64,
  ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_decode: () => ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_decode,
  ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_from_json: () => ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_from_json,
  ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_affine_point_bytes: () => ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_affine_point_bytes,
  ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_base64: () => ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_base64,
  ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_hex: () => ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_hex,
  ubrn_uniffi_arm_bindings_checksum_constructor_publickey_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_publickey_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_resource_create: () => ubrn_uniffi_arm_bindings_checksum_constructor_resource_create,
  ubrn_uniffi_arm_bindings_checksum_constructor_resource_decode: () => ubrn_uniffi_arm_bindings_checksum_constructor_resource_decode,
  ubrn_uniffi_arm_bindings_checksum_constructor_resource_from_bytes: () => ubrn_uniffi_arm_bindings_checksum_constructor_resource_from_bytes,
  ubrn_uniffi_arm_bindings_checksum_constructor_resource_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_resource_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_resourcewithlabel_from_encrypted: () => ubrn_uniffi_arm_bindings_checksum_constructor_resourcewithlabel_from_encrypted,
  ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_base64: () => ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_base64,
  ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_bytes: () => ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_bytes,
  ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_hex: () => ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_hex,
  ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_random: () => ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_random,
  ubrn_uniffi_arm_bindings_checksum_func_derive_nonce_from_nullifiers: () => ubrn_uniffi_arm_bindings_checksum_func_derive_nonce_from_nullifiers,
  ubrn_uniffi_arm_bindings_checksum_func_hash_bytes: () => ubrn_uniffi_arm_bindings_checksum_func_hash_bytes,
  ubrn_uniffi_arm_bindings_checksum_func_random_bytes: () => ubrn_uniffi_arm_bindings_checksum_func_random_bytes,
  ubrn_uniffi_arm_bindings_checksum_method_actiontree_root: () => ubrn_uniffi_arm_bindings_checksum_method_actiontree_root,
  ubrn_uniffi_arm_bindings_checksum_method_actiontree_to_witness: () => ubrn_uniffi_arm_bindings_checksum_method_actiontree_to_witness,
  ubrn_uniffi_arm_bindings_checksum_method_authoritysignature_to_bytes: () => ubrn_uniffi_arm_bindings_checksum_method_authoritysignature_to_bytes,
  ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_authorize: () => ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_authorize,
  ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_sign: () => ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_sign,
  ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_to_bytes: () => ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_to_bytes,
  ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_to_bytes: () => ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_to_bytes,
  ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_verify: () => ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_verify,
  ubrn_uniffi_arm_bindings_checksum_method_ciphertext_as_words: () => ubrn_uniffi_arm_bindings_checksum_method_ciphertext_as_words,
  ubrn_uniffi_arm_bindings_checksum_method_ciphertext_decrypt: () => ubrn_uniffi_arm_bindings_checksum_method_ciphertext_decrypt,
  ubrn_uniffi_arm_bindings_checksum_method_ciphertext_inner: () => ubrn_uniffi_arm_bindings_checksum_method_ciphertext_inner,
  ubrn_uniffi_arm_bindings_checksum_method_ciphertext_to_json: () => ubrn_uniffi_arm_bindings_checksum_method_ciphertext_to_json,
  ubrn_uniffi_arm_bindings_checksum_method_digest_to_bytes: () => ubrn_uniffi_arm_bindings_checksum_method_digest_to_bytes,
  ubrn_uniffi_arm_bindings_checksum_method_digest_to_hex: () => ubrn_uniffi_arm_bindings_checksum_method_digest_to_hex,
  ubrn_uniffi_arm_bindings_checksum_method_keypair_encode: () => ubrn_uniffi_arm_bindings_checksum_method_keypair_encode,
  ubrn_uniffi_arm_bindings_checksum_method_keypair_pk: () => ubrn_uniffi_arm_bindings_checksum_method_keypair_pk,
  ubrn_uniffi_arm_bindings_checksum_method_keypair_serialize: () => ubrn_uniffi_arm_bindings_checksum_method_keypair_serialize,
  ubrn_uniffi_arm_bindings_checksum_method_keypair_sk: () => ubrn_uniffi_arm_bindings_checksum_method_keypair_sk,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_commit: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_commit,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_inner: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_inner,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_to_base64: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_to_base64,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_inner: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_inner,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_to_base64: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_to_base64,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_cnk: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_cnk,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_encode: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_encode,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_nk: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_nk,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_to_json: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_to_json,
  ubrn_uniffi_arm_bindings_checksum_method_publickey_encode: () => ubrn_uniffi_arm_bindings_checksum_method_publickey_encode,
  ubrn_uniffi_arm_bindings_checksum_method_publickey_to_affine_point_bytes: () => ubrn_uniffi_arm_bindings_checksum_method_publickey_to_affine_point_bytes,
  ubrn_uniffi_arm_bindings_checksum_method_publickey_to_base64: () => ubrn_uniffi_arm_bindings_checksum_method_publickey_to_base64,
  ubrn_uniffi_arm_bindings_checksum_method_publickey_to_bytes: () => ubrn_uniffi_arm_bindings_checksum_method_publickey_to_bytes,
  ubrn_uniffi_arm_bindings_checksum_method_publickey_to_hex: () => ubrn_uniffi_arm_bindings_checksum_method_publickey_to_hex,
  ubrn_uniffi_arm_bindings_checksum_method_resource_commitment: () => ubrn_uniffi_arm_bindings_checksum_method_resource_commitment,
  ubrn_uniffi_arm_bindings_checksum_method_resource_encode: () => ubrn_uniffi_arm_bindings_checksum_method_resource_encode,
  ubrn_uniffi_arm_bindings_checksum_method_resource_nullifier: () => ubrn_uniffi_arm_bindings_checksum_method_resource_nullifier,
  ubrn_uniffi_arm_bindings_checksum_method_resource_with_nonce: () => ubrn_uniffi_arm_bindings_checksum_method_resource_with_nonce,
  ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_erc20_token_address: () => ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_erc20_token_address,
  ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_forwarder: () => ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_forwarder,
  ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_resource: () => ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_resource,
  ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_base64: () => ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_base64,
  ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_bytes: () => ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_bytes,
  ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_hex: () => ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_hex,
  ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_public_key: () => ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_public_key,
  ubrn_uniffi_arm_bindings_fn_clone_actiontree: () => ubrn_uniffi_arm_bindings_fn_clone_actiontree,
  ubrn_uniffi_arm_bindings_fn_clone_authoritysignature: () => ubrn_uniffi_arm_bindings_fn_clone_authoritysignature,
  ubrn_uniffi_arm_bindings_fn_clone_authoritysigningkey: () => ubrn_uniffi_arm_bindings_fn_clone_authoritysigningkey,
  ubrn_uniffi_arm_bindings_fn_clone_authorityverifyingkey: () => ubrn_uniffi_arm_bindings_fn_clone_authorityverifyingkey,
  ubrn_uniffi_arm_bindings_fn_clone_ciphertext: () => ubrn_uniffi_arm_bindings_fn_clone_ciphertext,
  ubrn_uniffi_arm_bindings_fn_clone_digest: () => ubrn_uniffi_arm_bindings_fn_clone_digest,
  ubrn_uniffi_arm_bindings_fn_clone_keypair: () => ubrn_uniffi_arm_bindings_fn_clone_keypair,
  ubrn_uniffi_arm_bindings_fn_clone_nullifierkey: () => ubrn_uniffi_arm_bindings_fn_clone_nullifierkey,
  ubrn_uniffi_arm_bindings_fn_clone_nullifierkeycommitment: () => ubrn_uniffi_arm_bindings_fn_clone_nullifierkeycommitment,
  ubrn_uniffi_arm_bindings_fn_clone_nullifierkeypair: () => ubrn_uniffi_arm_bindings_fn_clone_nullifierkeypair,
  ubrn_uniffi_arm_bindings_fn_clone_publickey: () => ubrn_uniffi_arm_bindings_fn_clone_publickey,
  ubrn_uniffi_arm_bindings_fn_clone_resource: () => ubrn_uniffi_arm_bindings_fn_clone_resource,
  ubrn_uniffi_arm_bindings_fn_clone_resourcewithlabel: () => ubrn_uniffi_arm_bindings_fn_clone_resourcewithlabel,
  ubrn_uniffi_arm_bindings_fn_clone_secretkey: () => ubrn_uniffi_arm_bindings_fn_clone_secretkey,
  ubrn_uniffi_arm_bindings_fn_constructor_actiontree_new: () => ubrn_uniffi_arm_bindings_fn_constructor_actiontree_new,
  ubrn_uniffi_arm_bindings_fn_constructor_authoritysignature_from_bytes: () => ubrn_uniffi_arm_bindings_fn_constructor_authoritysignature_from_bytes,
  ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_from_bytes: () => ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_from_bytes,
  ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_new: () => ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_new,
  ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_hex: () => ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_hex,
  ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_signing_key: () => ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_signing_key,
  ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_new: () => ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_new,
  ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_encrypt: () => ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_encrypt,
  ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_bytes: () => ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_bytes,
  ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_words: () => ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_words,
  ubrn_uniffi_arm_bindings_fn_constructor_digest_from_bytes: () => ubrn_uniffi_arm_bindings_fn_constructor_digest_from_bytes,
  ubrn_uniffi_arm_bindings_fn_constructor_digest_from_hex: () => ubrn_uniffi_arm_bindings_fn_constructor_digest_from_hex,
  ubrn_uniffi_arm_bindings_fn_constructor_digest_new: () => ubrn_uniffi_arm_bindings_fn_constructor_digest_new,
  ubrn_uniffi_arm_bindings_fn_constructor_digest_zero: () => ubrn_uniffi_arm_bindings_fn_constructor_digest_zero,
  ubrn_uniffi_arm_bindings_fn_constructor_keypair_decode: () => ubrn_uniffi_arm_bindings_fn_constructor_keypair_decode,
  ubrn_uniffi_arm_bindings_fn_constructor_keypair_deserialize: () => ubrn_uniffi_arm_bindings_fn_constructor_keypair_deserialize,
  ubrn_uniffi_arm_bindings_fn_constructor_keypair_new: () => ubrn_uniffi_arm_bindings_fn_constructor_keypair_new,
  ubrn_uniffi_arm_bindings_fn_constructor_keypair_random: () => ubrn_uniffi_arm_bindings_fn_constructor_keypair_random,
  ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_from_base64: () => ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_from_base64,
  ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_new: () => ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_new,
  ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_zero: () => ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_zero,
  ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_from_base64: () => ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_from_base64,
  ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_new: () => ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_new,
  ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_decode: () => ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_decode,
  ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_from_json: () => ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_from_json,
  ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_new: () => ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_new,
  ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_affine_point_bytes: () => ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_affine_point_bytes,
  ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_base64: () => ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_base64,
  ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_hex: () => ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_hex,
  ubrn_uniffi_arm_bindings_fn_constructor_publickey_new: () => ubrn_uniffi_arm_bindings_fn_constructor_publickey_new,
  ubrn_uniffi_arm_bindings_fn_constructor_resource_create: () => ubrn_uniffi_arm_bindings_fn_constructor_resource_create,
  ubrn_uniffi_arm_bindings_fn_constructor_resource_decode: () => ubrn_uniffi_arm_bindings_fn_constructor_resource_decode,
  ubrn_uniffi_arm_bindings_fn_constructor_resource_from_bytes: () => ubrn_uniffi_arm_bindings_fn_constructor_resource_from_bytes,
  ubrn_uniffi_arm_bindings_fn_constructor_resource_new: () => ubrn_uniffi_arm_bindings_fn_constructor_resource_new,
  ubrn_uniffi_arm_bindings_fn_constructor_resourcewithlabel_from_encrypted: () => ubrn_uniffi_arm_bindings_fn_constructor_resourcewithlabel_from_encrypted,
  ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_base64: () => ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_base64,
  ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_bytes: () => ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_bytes,
  ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_hex: () => ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_hex,
  ubrn_uniffi_arm_bindings_fn_constructor_secretkey_new: () => ubrn_uniffi_arm_bindings_fn_constructor_secretkey_new,
  ubrn_uniffi_arm_bindings_fn_constructor_secretkey_random: () => ubrn_uniffi_arm_bindings_fn_constructor_secretkey_random,
  ubrn_uniffi_arm_bindings_fn_free_actiontree: () => ubrn_uniffi_arm_bindings_fn_free_actiontree,
  ubrn_uniffi_arm_bindings_fn_free_authoritysignature: () => ubrn_uniffi_arm_bindings_fn_free_authoritysignature,
  ubrn_uniffi_arm_bindings_fn_free_authoritysigningkey: () => ubrn_uniffi_arm_bindings_fn_free_authoritysigningkey,
  ubrn_uniffi_arm_bindings_fn_free_authorityverifyingkey: () => ubrn_uniffi_arm_bindings_fn_free_authorityverifyingkey,
  ubrn_uniffi_arm_bindings_fn_free_ciphertext: () => ubrn_uniffi_arm_bindings_fn_free_ciphertext,
  ubrn_uniffi_arm_bindings_fn_free_digest: () => ubrn_uniffi_arm_bindings_fn_free_digest,
  ubrn_uniffi_arm_bindings_fn_free_keypair: () => ubrn_uniffi_arm_bindings_fn_free_keypair,
  ubrn_uniffi_arm_bindings_fn_free_nullifierkey: () => ubrn_uniffi_arm_bindings_fn_free_nullifierkey,
  ubrn_uniffi_arm_bindings_fn_free_nullifierkeycommitment: () => ubrn_uniffi_arm_bindings_fn_free_nullifierkeycommitment,
  ubrn_uniffi_arm_bindings_fn_free_nullifierkeypair: () => ubrn_uniffi_arm_bindings_fn_free_nullifierkeypair,
  ubrn_uniffi_arm_bindings_fn_free_publickey: () => ubrn_uniffi_arm_bindings_fn_free_publickey,
  ubrn_uniffi_arm_bindings_fn_free_resource: () => ubrn_uniffi_arm_bindings_fn_free_resource,
  ubrn_uniffi_arm_bindings_fn_free_resourcewithlabel: () => ubrn_uniffi_arm_bindings_fn_free_resourcewithlabel,
  ubrn_uniffi_arm_bindings_fn_free_secretkey: () => ubrn_uniffi_arm_bindings_fn_free_secretkey,
  ubrn_uniffi_arm_bindings_fn_func_derive_nonce_from_nullifiers: () => ubrn_uniffi_arm_bindings_fn_func_derive_nonce_from_nullifiers,
  ubrn_uniffi_arm_bindings_fn_func_hash_bytes: () => ubrn_uniffi_arm_bindings_fn_func_hash_bytes,
  ubrn_uniffi_arm_bindings_fn_func_random_bytes: () => ubrn_uniffi_arm_bindings_fn_func_random_bytes,
  ubrn_uniffi_arm_bindings_fn_method_actiontree_root: () => ubrn_uniffi_arm_bindings_fn_method_actiontree_root,
  ubrn_uniffi_arm_bindings_fn_method_actiontree_to_witness: () => ubrn_uniffi_arm_bindings_fn_method_actiontree_to_witness,
  ubrn_uniffi_arm_bindings_fn_method_authoritysignature_to_bytes: () => ubrn_uniffi_arm_bindings_fn_method_authoritysignature_to_bytes,
  ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_authorize: () => ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_authorize,
  ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_sign: () => ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_sign,
  ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_to_bytes: () => ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_to_bytes,
  ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_to_bytes: () => ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_to_bytes,
  ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_verify: () => ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_verify,
  ubrn_uniffi_arm_bindings_fn_method_ciphertext_as_words: () => ubrn_uniffi_arm_bindings_fn_method_ciphertext_as_words,
  ubrn_uniffi_arm_bindings_fn_method_ciphertext_decrypt: () => ubrn_uniffi_arm_bindings_fn_method_ciphertext_decrypt,
  ubrn_uniffi_arm_bindings_fn_method_ciphertext_inner: () => ubrn_uniffi_arm_bindings_fn_method_ciphertext_inner,
  ubrn_uniffi_arm_bindings_fn_method_ciphertext_to_json: () => ubrn_uniffi_arm_bindings_fn_method_ciphertext_to_json,
  ubrn_uniffi_arm_bindings_fn_method_digest_to_bytes: () => ubrn_uniffi_arm_bindings_fn_method_digest_to_bytes,
  ubrn_uniffi_arm_bindings_fn_method_digest_to_hex: () => ubrn_uniffi_arm_bindings_fn_method_digest_to_hex,
  ubrn_uniffi_arm_bindings_fn_method_keypair_encode: () => ubrn_uniffi_arm_bindings_fn_method_keypair_encode,
  ubrn_uniffi_arm_bindings_fn_method_keypair_pk: () => ubrn_uniffi_arm_bindings_fn_method_keypair_pk,
  ubrn_uniffi_arm_bindings_fn_method_keypair_serialize: () => ubrn_uniffi_arm_bindings_fn_method_keypair_serialize,
  ubrn_uniffi_arm_bindings_fn_method_keypair_sk: () => ubrn_uniffi_arm_bindings_fn_method_keypair_sk,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkey_commit: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkey_commit,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkey_inner: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkey_inner,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkey_to_base64: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkey_to_base64,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_inner: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_inner,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_to_base64: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_to_base64,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_cnk: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_cnk,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_encode: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_encode,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_nk: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_nk,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_to_json: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_to_json,
  ubrn_uniffi_arm_bindings_fn_method_publickey_encode: () => ubrn_uniffi_arm_bindings_fn_method_publickey_encode,
  ubrn_uniffi_arm_bindings_fn_method_publickey_to_affine_point_bytes: () => ubrn_uniffi_arm_bindings_fn_method_publickey_to_affine_point_bytes,
  ubrn_uniffi_arm_bindings_fn_method_publickey_to_base64: () => ubrn_uniffi_arm_bindings_fn_method_publickey_to_base64,
  ubrn_uniffi_arm_bindings_fn_method_publickey_to_bytes: () => ubrn_uniffi_arm_bindings_fn_method_publickey_to_bytes,
  ubrn_uniffi_arm_bindings_fn_method_publickey_to_hex: () => ubrn_uniffi_arm_bindings_fn_method_publickey_to_hex,
  ubrn_uniffi_arm_bindings_fn_method_resource_commitment: () => ubrn_uniffi_arm_bindings_fn_method_resource_commitment,
  ubrn_uniffi_arm_bindings_fn_method_resource_encode: () => ubrn_uniffi_arm_bindings_fn_method_resource_encode,
  ubrn_uniffi_arm_bindings_fn_method_resource_nullifier: () => ubrn_uniffi_arm_bindings_fn_method_resource_nullifier,
  ubrn_uniffi_arm_bindings_fn_method_resource_with_nonce: () => ubrn_uniffi_arm_bindings_fn_method_resource_with_nonce,
  ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_erc20_token_address: () => ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_erc20_token_address,
  ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_forwarder: () => ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_forwarder,
  ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_resource: () => ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_resource,
  ubrn_uniffi_arm_bindings_fn_method_secretkey_to_base64: () => ubrn_uniffi_arm_bindings_fn_method_secretkey_to_base64,
  ubrn_uniffi_arm_bindings_fn_method_secretkey_to_bytes: () => ubrn_uniffi_arm_bindings_fn_method_secretkey_to_bytes,
  ubrn_uniffi_arm_bindings_fn_method_secretkey_to_hex: () => ubrn_uniffi_arm_bindings_fn_method_secretkey_to_hex,
  ubrn_uniffi_arm_bindings_fn_method_secretkey_to_public_key: () => ubrn_uniffi_arm_bindings_fn_method_secretkey_to_public_key
});
var wasm;
var heap = new Array(128).fill(void 0);
heap.push(void 0, null, true, false);
function getObject(idx) {
  return heap[idx];
}
var heap_next = heap.length;
function addHeapObject(obj) {
  if (heap_next === heap.length) heap.push(heap.length + 1);
  const idx = heap_next;
  heap_next = heap[idx];
  heap[idx] = obj;
  return idx;
}
function handleError(f, args) {
  try {
    return f.apply(this, args);
  } catch (e) {
    wasm.__wbindgen_export_0(addHeapObject(e));
  }
}
var cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
  if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
  return cachedUint8ArrayMemory0;
}
function getArrayU8FromWasm0(ptr, len) {
  ptr = ptr >>> 0;
  return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}
var cachedTextDecoder = typeof TextDecoder !== "undefined" ? new TextDecoder("utf-8", {
  ignoreBOM: true,
  fatal: true
}) : { decode: () => {
  throw Error("TextDecoder not available");
} };
if (typeof TextDecoder !== "undefined") cachedTextDecoder.decode();
function getStringFromWasm0(ptr, len) {
  ptr = ptr >>> 0;
  return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}
function dropObject(idx) {
  if (idx < 132) return;
  heap[idx] = heap_next;
  heap_next = idx;
}
function takeObject(idx) {
  const ret = getObject(idx);
  dropObject(idx);
  return ret;
}
function isLikeNone(x) {
  return x === void 0 || x === null;
}
function _assertClass(instance, klass) {
  if (!(instance instanceof klass)) throw new Error(`expected instance of ${klass.name}`);
}
function ubrn_uniffi_arm_bindings_fn_clone_actiontree(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_actiontree(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
var cachedDataViewMemory0 = null;
function getDataViewMemory0() {
  if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || cachedDataViewMemory0.buffer.detached === void 0 && cachedDataViewMemory0.buffer !== wasm.memory.buffer) cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
  return cachedDataViewMemory0;
}
function ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_to_bytes(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_to_bytes(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
var WASM_VECTOR_LEN = 0;
function passArray8ToWasm0(arg, malloc) {
  const ptr = malloc(arg.length * 1, 1) >>> 0;
  getUint8ArrayMemory0().set(arg, ptr / 1);
  WASM_VECTOR_LEN = arg.length;
  return ptr;
}
function ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_verify(ptr, domain, message, signature, f_status_) {
  const ptr0 = passArray8ToWasm0(domain, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  const ptr1 = passArray8ToWasm0(message, wasm.__wbindgen_export_2);
  const len1 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_verify(ptr, ptr0, len0, ptr1, len1, signature, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_clone_digest(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_digest(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_encrypt(message, receiver_pk, sender_sk, f_status_) {
  const ptr0 = passArray8ToWasm0(message, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_encrypt(ptr0, len0, receiver_pk, sender_sk, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_bytes(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_bytes(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_words(words, f_status_) {
  const ptr0 = passArray8ToWasm0(words, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_words(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_ciphertext_as_words(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_ciphertext_as_words(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_ciphertext_decrypt(ptr, sk, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_ciphertext_decrypt(retptr, ptr, sk, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_ciphertext_inner(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_ciphertext_inner(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_ciphertext_to_json(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_ciphertext_to_json(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_keypair(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_keypair(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_keypair(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_keypair(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_free_digest(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_digest(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_digest_from_bytes(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_digest_from_bytes(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_digest_from_hex(hex, f_status_) {
  const ptr0 = passArray8ToWasm0(hex, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_digest_from_hex(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_digest_new(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_digest_new(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_digest_zero(f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_digest_zero(f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_digest_to_bytes(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_digest_to_bytes(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_digest_to_hex(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_digest_to_hex(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_ciphertext(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_ciphertext(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_ciphertext(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_ciphertext(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_keypair_decode(encoded, f_status_) {
  const ptr0 = passArray8ToWasm0(encoded, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_keypair_decode(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_keypair_deserialize(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_keypair_deserialize(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_keypair_new(sk_bytes, pk_bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(sk_bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  const ptr1 = passArray8ToWasm0(pk_bytes, wasm.__wbindgen_export_2);
  const len1 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_keypair_new(ptr0, len0, ptr1, len1, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_hex(pk_hex, f_status_) {
  const ptr0 = passArray8ToWasm0(pk_hex, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_hex(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_publickey_new(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_publickey_new(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_publickey_encode(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_publickey_encode(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_publickey_to_affine_point_bytes(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_publickey_to_affine_point_bytes(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_publickey_to_base64(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_publickey_to_base64(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_publickey_to_bytes(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_publickey_to_bytes(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_publickey_to_hex(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_publickey_to_hex(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_secretkey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_secretkey(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_keypair_random(f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_keypair_random(f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_keypair_encode(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_keypair_encode(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_keypair_pk(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_keypair_pk(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_keypair_serialize(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_keypair_serialize(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_keypair_sk(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_keypair_sk(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_clone_publickey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_publickey(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_publickey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_publickey(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_affine_point_bytes(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_affine_point_bytes(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_base64(pk_b64, f_status_) {
  const ptr0 = passArray8ToWasm0(pk_b64, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_base64(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_secretkey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_secretkey(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_base64(sk_b64, f_status_) {
  const ptr0 = passArray8ToWasm0(sk_b64, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_base64(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_bytes(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_bytes(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_hex(sk_hex, f_status_) {
  const ptr0 = passArray8ToWasm0(sk_hex, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_hex(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_from_base64(encoded, f_status_) {
  const ptr0 = passArray8ToWasm0(encoded, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_from_base64(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_new(nk_bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(nk_bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_new(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_zero(f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_zero(f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkey_commit(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkey_commit(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkey_inner(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkey_inner(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkey_to_base64(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkey_to_base64(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_nullifierkeycommitment(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_nullifierkeycommitment(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_nullifierkeycommitment(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_nullifierkeycommitment(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_from_base64(encoded, f_status_) {
  const ptr0 = passArray8ToWasm0(encoded, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_from_base64(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_actiontree(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_actiontree(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_secretkey_new(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_secretkey_new(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_secretkey_random(f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_secretkey_random(f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_secretkey_to_base64(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_secretkey_to_base64(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_secretkey_to_bytes(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_secretkey_to_bytes(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_secretkey_to_hex(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_secretkey_to_hex(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_secretkey_to_public_key(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_secretkey_to_public_key(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_clone_nullifierkey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_nullifierkey(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_nullifierkey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_nullifierkey(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_new(nk_cmt_bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(nk_cmt_bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_new(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_inner(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_inner(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_to_base64(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_to_base64(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_resource(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_resource(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_resource(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_resource(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_resource_create(logic_ref, label_ref, quantity, value_ref, is_ephemeral, nonce, nk_cmt, f_status_) {
  const ptr0 = passArray8ToWasm0(quantity, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_resource_create(logic_ref, label_ref, ptr0, len0, value_ref, is_ephemeral, nonce, nk_cmt, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_resource_decode(encoded, f_status_) {
  const ptr0 = passArray8ToWasm0(encoded, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_resource_decode(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_resource_from_bytes(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_resource_from_bytes(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_resource_new(props, f_status_) {
  const ptr0 = passArray8ToWasm0(props, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_resource_new(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_resource_commitment(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_resource_commitment(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_resource_encode(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_resource_encode(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_resource_nullifier(ptr, nf_key, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_resource_nullifier(ptr, nf_key, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_clone_nullifierkeypair(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_nullifierkeypair(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_nullifierkeypair(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_nullifierkeypair(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_decode(encoded, f_status_) {
  const ptr0 = passArray8ToWasm0(encoded, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_decode(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_from_json(json, f_status_) {
  const ptr0 = passArray8ToWasm0(json, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_from_json(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_new(nk, cnk, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_new(nk, cnk, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_cnk(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_cnk(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_encode(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_encode(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_nk(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_nk(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_to_json(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_to_json(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_resource_with_nonce(ptr, nonce, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_resource_with_nonce(ptr, nonce, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_clone_resourcewithlabel(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_resourcewithlabel(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_resourcewithlabel(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_resourcewithlabel(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_checksum_func_random_bytes() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_func_random_bytes();
}
function ubrn_uniffi_arm_bindings_checksum_method_actiontree_root() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_actiontree_root();
}
function ubrn_uniffi_arm_bindings_checksum_method_actiontree_to_witness() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_actiontree_to_witness();
}
function ubrn_uniffi_arm_bindings_checksum_method_authoritysignature_to_bytes() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_authoritysignature_to_bytes();
}
function ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_authorize() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_authorize();
}
function ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_sign() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_sign();
}
function ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_to_bytes() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_to_bytes();
}
function ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_to_bytes() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_to_bytes();
}
function ubrn_uniffi_arm_bindings_fn_constructor_resourcewithlabel_from_encrypted(payload, sk_bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(payload, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  const ptr1 = passArray8ToWasm0(sk_bytes, wasm.__wbindgen_export_2);
  const len1 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_resourcewithlabel_from_encrypted(ptr0, len0, ptr1, len1, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_erc20_token_address(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_erc20_token_address(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_forwarder(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_forwarder(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_resource(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_resource(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_func_derive_nonce_from_nullifiers(index, nullifiers, f_status_) {
  const ptr0 = passArray8ToWasm0(nullifiers, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_func_derive_nonce_from_nullifiers(index, ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_func_hash_bytes(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_func_hash_bytes(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_func_random_bytes(f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_func_random_bytes(retptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_checksum_func_derive_nonce_from_nullifiers() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_func_derive_nonce_from_nullifiers();
}
function ubrn_uniffi_arm_bindings_checksum_func_hash_bytes() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_func_hash_bytes();
}
function ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_verify() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_verify();
}
function ubrn_uniffi_arm_bindings_checksum_method_digest_to_bytes() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_digest_to_bytes();
}
function ubrn_uniffi_arm_bindings_checksum_method_digest_to_hex() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_digest_to_hex();
}
function ubrn_uniffi_arm_bindings_checksum_method_ciphertext_as_words() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_ciphertext_as_words();
}
function ubrn_uniffi_arm_bindings_checksum_method_publickey_to_affine_point_bytes() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_publickey_to_affine_point_bytes();
}
function ubrn_uniffi_arm_bindings_checksum_method_publickey_to_base64() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_publickey_to_base64();
}
function ubrn_uniffi_arm_bindings_checksum_method_publickey_to_bytes() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_publickey_to_bytes();
}
function ubrn_uniffi_arm_bindings_checksum_method_publickey_to_hex() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_publickey_to_hex();
}
function ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_base64() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_base64();
}
function ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_bytes() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_bytes();
}
function ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_hex() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_hex();
}
function ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_public_key() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_public_key();
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_commit() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_commit();
}
function ubrn_uniffi_arm_bindings_fn_constructor_actiontree_new(leaves, f_status_) {
  const ptr0 = passArray8ToWasm0(leaves, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_actiontree_new(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_checksum_method_ciphertext_decrypt() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_ciphertext_decrypt();
}
function ubrn_uniffi_arm_bindings_checksum_method_ciphertext_inner() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_ciphertext_inner();
}
function ubrn_uniffi_arm_bindings_checksum_method_ciphertext_to_json() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_ciphertext_to_json();
}
function ubrn_uniffi_arm_bindings_checksum_method_keypair_encode() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_keypair_encode();
}
function ubrn_uniffi_arm_bindings_checksum_method_keypair_pk() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_keypair_pk();
}
function ubrn_uniffi_arm_bindings_checksum_method_keypair_serialize() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_keypair_serialize();
}
function ubrn_uniffi_arm_bindings_checksum_method_keypair_sk() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_keypair_sk();
}
function ubrn_uniffi_arm_bindings_checksum_method_publickey_encode() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_publickey_encode();
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_inner() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_inner();
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_to_base64() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_to_base64();
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_inner() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_inner();
}
function ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_erc20_token_address() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_erc20_token_address();
}
function ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_forwarder() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_forwarder();
}
function ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_resource() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_resource();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_actiontree_new() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_actiontree_new();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_authoritysignature_from_bytes() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_authoritysignature_from_bytes();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_from_bytes() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_from_bytes();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_new() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_new();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_hex() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_hex();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_signing_key() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_signing_key();
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_to_base64() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_to_base64();
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_cnk() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_cnk();
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_encode() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_encode();
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_nk() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_nk();
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_to_json() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_to_json();
}
function ubrn_uniffi_arm_bindings_checksum_method_resource_commitment() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_resource_commitment();
}
function ubrn_uniffi_arm_bindings_checksum_method_resource_encode() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_resource_encode();
}
function ubrn_uniffi_arm_bindings_checksum_method_resource_nullifier() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_resource_nullifier();
}
function ubrn_uniffi_arm_bindings_checksum_method_resource_with_nonce() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_method_resource_with_nonce();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_new() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_new();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_bytes() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_bytes();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_hex() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_hex();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_affine_point_bytes() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_affine_point_bytes();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_base64() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_base64();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_hex() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_hex();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_publickey_new() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_publickey_new();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_base64() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_base64();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_bytes() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_bytes();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_hex() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_hex();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_new() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_new();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_digest_new() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_digest_new();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_digest_zero() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_digest_zero();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_encrypt() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_encrypt();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_bytes() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_bytes();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_words() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_words();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_keypair_decode() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_keypair_decode();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_keypair_deserialize() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_keypair_deserialize();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_keypair_new() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_keypair_new();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_keypair_random() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_keypair_random();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_random() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_random();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_from_base64() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_from_base64();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_new() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_new();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_zero() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_zero();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_resource_new() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_resource_new();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_resourcewithlabel_from_encrypted() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_resourcewithlabel_from_encrypted();
}
function ubrn_ffi_arm_bindings_uniffi_contract_version() {
  return wasm.ubrn_ffi_arm_bindings_uniffi_contract_version() >>> 0;
}
function ubrn_uniffi_arm_bindings_fn_method_actiontree_root(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_actiontree_root(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_from_base64() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_from_base64();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_new() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_new();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_decode() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_decode();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_from_json() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_from_json();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_new() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_new();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_resource_create() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_resource_create();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_resource_decode() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_resource_decode();
}
function ubrn_uniffi_arm_bindings_checksum_constructor_resource_from_bytes() {
  return wasm.ubrn_uniffi_arm_bindings_checksum_constructor_resource_from_bytes();
}
function ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_new(f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_new(f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_authorize(ptr, domain, action_tree, f_status_) {
  const ptr0 = passArray8ToWasm0(domain, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_authorize(ptr, ptr0, len0, action_tree, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_sign(ptr, domain, message, f_status_) {
  const ptr0 = passArray8ToWasm0(domain, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  const ptr1 = passArray8ToWasm0(message, wasm.__wbindgen_export_2);
  const len1 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_sign(ptr, ptr0, len0, ptr1, len1, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_to_bytes(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_to_bytes(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_authorityverifyingkey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_authorityverifyingkey(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_authorityverifyingkey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_authorityverifyingkey(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_hex(pk_hex, f_status_) {
  const ptr0 = passArray8ToWasm0(pk_hex, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_hex(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_signing_key(signing_key, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_signing_key(signing_key, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_new(pk_bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(pk_bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_new(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_actiontree_to_witness(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_actiontree_to_witness(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_authoritysignature(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_authoritysignature(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_authoritysignature(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_authoritysignature(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_authoritysignature_from_bytes(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_authoritysignature_from_bytes(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_authoritysignature_to_bytes(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_authoritysignature_to_bytes(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_authoritysigningkey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_authoritysigningkey(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_authoritysigningkey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_authoritysigningkey(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_from_bytes(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_from_bytes(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
var RustCallStatusFinalization = typeof FinalizationRegistry === "undefined" ? {
  register: () => {
  },
  unregister: () => {
  }
} : new FinalizationRegistry((ptr) => wasm.__wbg_rustcallstatus_free(ptr >>> 0, 1));
var RustCallStatus = class {
  __destroy_into_raw() {
    const ptr = this.__wbg_ptr;
    this.__wbg_ptr = 0;
    RustCallStatusFinalization.unregister(this);
    return ptr;
  }
  free() {
    const ptr = this.__destroy_into_raw();
    wasm.__wbg_rustcallstatus_free(ptr, 0);
  }
  /**
  * @returns {number}
  */
  get code() {
    return wasm.__wbg_get_rustcallstatus_code(this.__wbg_ptr);
  }
  /**
  * @param {number} arg0
  */
  set code(arg0) {
    wasm.__wbg_set_rustcallstatus_code(this.__wbg_ptr, arg0);
  }
  /**
  * @param {Uint8Array | null} [bytes]
  */
  set errorBuf(bytes) {
    var ptr0 = isLikeNone(bytes) ? 0 : passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
    var len0 = WASM_VECTOR_LEN;
    wasm.rustcallstatus_set_error_buf(this.__wbg_ptr, ptr0, len0);
  }
  constructor() {
    const ret = wasm.rustcallstatus_new();
    this.__wbg_ptr = ret >>> 0;
    RustCallStatusFinalization.register(this, this.__wbg_ptr, this);
    return this;
  }
  /**
  * @returns {Uint8Array | undefined}
  */
  get errorBuf() {
    try {
      const ptr = this.__destroy_into_raw();
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      wasm.rustcallstatus_error_buf(retptr, ptr);
      var r0 = getDataViewMemory0().getInt32(retptr + 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4, true);
      let v1;
      if (r0 !== 0) {
        v1 = getArrayU8FromWasm0(r0, r1).slice();
        wasm.__wbindgen_export_1(r0, r1 * 1, 1);
      }
      return v1;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
};
async function __wbg_load(module2, imports) {
  if (typeof Response === "function" && module2 instanceof Response) {
    if (typeof WebAssembly.instantiateStreaming === "function") try {
      return await WebAssembly.instantiateStreaming(module2, imports);
    } catch (e) {
      if (module2.headers.get("Content-Type") != "application/wasm") console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);
      else throw e;
    }
    const bytes = await module2.arrayBuffer();
    return await WebAssembly.instantiate(bytes, imports);
  } else {
    const instance = await WebAssembly.instantiate(module2, imports);
    if (instance instanceof WebAssembly.Instance) return {
      instance,
      module: module2
    };
    else return instance;
  }
}
function __wbg_get_imports() {
  const imports = {};
  imports.wbg = {};
  imports.wbg.__wbg_buffer_609cc3eee51ed158 = function(arg0) {
    const ret = getObject(arg0).buffer;
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_call_672a4d21634d4a24 = function() {
    return handleError(function(arg0, arg1) {
      return addHeapObject(getObject(arg0).call(getObject(arg1)));
    }, arguments);
  };
  imports.wbg.__wbg_call_7cccdd69e0791ae2 = function() {
    return handleError(function(arg0, arg1, arg2) {
      return addHeapObject(getObject(arg0).call(getObject(arg1), getObject(arg2)));
    }, arguments);
  };
  imports.wbg.__wbg_crypto_86f2631e91b51511 = function(arg0) {
    const ret = getObject(arg0).crypto;
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_getRandomValues_1c61fac11405ffdc = function() {
    return handleError(function(arg0, arg1) {
      globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));
    }, arguments);
  };
  imports.wbg.__wbg_getRandomValues_b3f15fcbfabb0f8b = function() {
    return handleError(function(arg0, arg1) {
      getObject(arg0).getRandomValues(getObject(arg1));
    }, arguments);
  };
  imports.wbg.__wbg_msCrypto_d562bbe83e0d4b91 = function(arg0) {
    const ret = getObject(arg0).msCrypto;
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_new_a12002a7f91c75be = function(arg0) {
    return addHeapObject(new Uint8Array(getObject(arg0)));
  };
  imports.wbg.__wbg_newnoargs_105ed471475aaf50 = function(arg0, arg1) {
    return addHeapObject(new Function(getStringFromWasm0(arg0, arg1)));
  };
  imports.wbg.__wbg_newwithbyteoffsetandlength_d97e637ebe145a9a = function(arg0, arg1, arg2) {
    return addHeapObject(new Uint8Array(getObject(arg0), arg1 >>> 0, arg2 >>> 0));
  };
  imports.wbg.__wbg_newwithlength_a381634e90c276d4 = function(arg0) {
    return addHeapObject(new Uint8Array(arg0 >>> 0));
  };
  imports.wbg.__wbg_node_e1f24f89a7336c2e = function(arg0) {
    const ret = getObject(arg0).node;
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_process_3975fd6c72f520aa = function(arg0) {
    const ret = getObject(arg0).process;
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_randomFillSync_f8c153b79f285817 = function() {
    return handleError(function(arg0, arg1) {
      getObject(arg0).randomFillSync(takeObject(arg1));
    }, arguments);
  };
  imports.wbg.__wbg_require_b74f47fc2d022fd6 = function() {
    return handleError(function() {
      const ret = module.require;
      return addHeapObject(ret);
    }, arguments);
  };
  imports.wbg.__wbg_set_65595bdd868b3009 = function(arg0, arg1, arg2) {
    getObject(arg0).set(getObject(arg1), arg2 >>> 0);
  };
  imports.wbg.__wbg_static_accessor_GLOBAL_88a902d13a557d07 = function() {
    const ret = typeof global === "undefined" ? null : global;
    return isLikeNone(ret) ? 0 : addHeapObject(ret);
  };
  imports.wbg.__wbg_static_accessor_GLOBAL_THIS_56578be7e9f832b0 = function() {
    const ret = typeof globalThis === "undefined" ? null : globalThis;
    return isLikeNone(ret) ? 0 : addHeapObject(ret);
  };
  imports.wbg.__wbg_static_accessor_SELF_37c5d418e4bf5819 = function() {
    const ret = typeof self === "undefined" ? null : self;
    return isLikeNone(ret) ? 0 : addHeapObject(ret);
  };
  imports.wbg.__wbg_static_accessor_WINDOW_5de37043a91a9c40 = function() {
    const ret = typeof window === "undefined" ? null : window;
    return isLikeNone(ret) ? 0 : addHeapObject(ret);
  };
  imports.wbg.__wbg_subarray_aa9065fa9dc5df96 = function(arg0, arg1, arg2) {
    return addHeapObject(getObject(arg0).subarray(arg1 >>> 0, arg2 >>> 0));
  };
  imports.wbg.__wbg_versions_4e31226f5e8dc909 = function(arg0) {
    const ret = getObject(arg0).versions;
    return addHeapObject(ret);
  };
  imports.wbg.__wbindgen_is_function = function(arg0) {
    return typeof getObject(arg0) === "function";
  };
  imports.wbg.__wbindgen_is_object = function(arg0) {
    const val = getObject(arg0);
    return typeof val === "object" && val !== null;
  };
  imports.wbg.__wbindgen_is_string = function(arg0) {
    return typeof getObject(arg0) === "string";
  };
  imports.wbg.__wbindgen_is_undefined = function(arg0) {
    return getObject(arg0) === void 0;
  };
  imports.wbg.__wbindgen_memory = function() {
    const ret = wasm.memory;
    return addHeapObject(ret);
  };
  imports.wbg.__wbindgen_object_clone_ref = function(arg0) {
    return addHeapObject(getObject(arg0));
  };
  imports.wbg.__wbindgen_object_drop_ref = function(arg0) {
    takeObject(arg0);
  };
  imports.wbg.__wbindgen_string_new = function(arg0, arg1) {
    return addHeapObject(getStringFromWasm0(arg0, arg1));
  };
  imports.wbg.__wbindgen_throw = function(arg0, arg1) {
    throw new Error(getStringFromWasm0(arg0, arg1));
  };
  return imports;
}
function __wbg_init_memory(imports, memory) {
}
function __wbg_finalize_init(instance, module2) {
  wasm = instance.exports;
  __wbg_init.__wbindgen_wasm_module = module2;
  cachedDataViewMemory0 = null;
  cachedUint8ArrayMemory0 = null;
  return wasm;
}
function initSync(module2) {
  if (wasm !== void 0) return wasm;
  if (typeof module2 !== "undefined") if (Object.getPrototypeOf(module2) === Object.prototype) ({ module: module2 } = module2);
  else console.warn("using deprecated parameters for `initSync()`; pass a single object instead");
  const imports = __wbg_get_imports();
  __wbg_init_memory(imports);
  if (!(module2 instanceof WebAssembly.Module)) module2 = new WebAssembly.Module(module2);
  return __wbg_finalize_init(new WebAssembly.Instance(module2, imports), module2);
}
async function __wbg_init(module_or_path) {
  if (wasm !== void 0) return wasm;
  if (typeof module_or_path !== "undefined") if (Object.getPrototypeOf(module_or_path) === Object.prototype) ({ module_or_path } = module_or_path);
  else console.warn("using deprecated parameters for the initialization function; pass a single object instead");
  const imports = __wbg_get_imports();
  if (typeof module_or_path === "string" || typeof Request === "function" && module_or_path instanceof Request || typeof URL === "function" && module_or_path instanceof URL) module_or_path = fetch(module_or_path);
  __wbg_init_memory(imports);
  const { instance, module: module2 } = await __wbg_load(await module_or_path, imports);
  return __wbg_finalize_init(instance, module2);
}
var _nativeModule = Object.assign({}, wasm_bindgen_exports, {
  rustbuffer_alloc: (n) => new Uint8Array(n),
  rustbuffer_free: (_) => {
  }
});
var nativeModule = () => _nativeModule;
var uniffiCaller = new UniffiRustCaller(() => new RustCallStatus());
var FfiConverterString = uniffiCreateFfiConverterString((() => {
  const encoder2 = new TextEncoder();
  const decoder = new TextDecoder();
  return {
    stringToBytes: (s) => encoder2.encode(s),
    bytesToString: (ab) => decoder.decode(ab),
    stringByteLength: (s) => encoder2.encode(s).byteLength,
    writeStringIntoBuffer: (s, buf, offset) => {
      const view = new Uint8Array(buf.arrayBuffer, offset, buf.arrayBuffer.byteLength - offset);
      return encoder2.encodeInto(s, view).written;
    },
    readStringFromBuffer: (buf, offset, length) => decoder.decode(new Uint8Array(buf.arrayBuffer, offset, length))
  };
})());
var EncodedKeypair = (() => {
  const defaults = () => ({});
  const create = uniffiCreateRecord(defaults);
  return Object.freeze({
    create,
    new: create,
    defaults: () => Object.freeze(defaults())
  });
})();
var FfiConverterTypeEncodedKeypair = (() => {
  class FFIConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      return {
        secretKey: FfiConverterString.readFromCursor(c),
        publicKey: FfiConverterString.readFromCursor(c)
      };
    }
    writeIntoCursor(value, c) {
      FfiConverterString.writeIntoCursor(value.secretKey, c);
      FfiConverterString.writeIntoCursor(value.publicKey, c);
    }
    allocationSize(value) {
      return FfiConverterString.allocationSize(value.secretKey) + FfiConverterString.allocationSize(value.publicKey);
    }
  }
  return new FFIConverter();
})();
var EncodedNullifierKeyPair = (() => {
  const defaults = () => ({});
  const create = uniffiCreateRecord(defaults);
  return Object.freeze({
    create,
    new: create,
    defaults: () => Object.freeze(defaults())
  });
})();
var FfiConverterTypeEncodedNullifierKeyPair = (() => {
  class FFIConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      return {
        nk: FfiConverterString.readFromCursor(c),
        cnk: FfiConverterString.readFromCursor(c)
      };
    }
    writeIntoCursor(value, c) {
      FfiConverterString.writeIntoCursor(value.nk, c);
      FfiConverterString.writeIntoCursor(value.cnk, c);
    }
    allocationSize(value) {
      return FfiConverterString.allocationSize(value.nk) + FfiConverterString.allocationSize(value.cnk);
    }
  }
  return new FFIConverter();
})();
var FfiConverterTypeQuantity = (() => {
  const intermediateConverter = FfiConverterString;
  class FFIConverter {
    lift(value) {
      const intermediate = intermediateConverter.lift(value);
      return BigInt(intermediate);
    }
    lower(value, alloc) {
      const intermediate = value.toString();
      return intermediateConverter.lower(intermediate, alloc);
    }
    readFromCursor(c) {
      const intermediate = intermediateConverter.readFromCursor(c);
      return BigInt(intermediate);
    }
    writeIntoCursor(value, c) {
      const intermediate = value.toString();
      intermediateConverter.writeIntoCursor(intermediate, c);
    }
    allocationSize(value) {
      const intermediate = value.toString();
      return intermediateConverter.allocationSize(intermediate);
    }
  }
  return new FFIConverter();
})();
var EncodedResource = (() => {
  const defaults = () => ({});
  const create = uniffiCreateRecord(defaults);
  return Object.freeze({
    create,
    new: create,
    defaults: () => Object.freeze(defaults())
  });
})();
var FfiConverterTypeEncodedResource = (() => {
  class FFIConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      return {
        isEphemeral: FfiConverterBool.readFromCursor(c),
        quantity: FfiConverterTypeQuantity.readFromCursor(c),
        logicRef: FfiConverterString.readFromCursor(c),
        labelRef: FfiConverterString.readFromCursor(c),
        valueRef: FfiConverterString.readFromCursor(c),
        nonce: FfiConverterString.readFromCursor(c),
        randSeed: FfiConverterString.readFromCursor(c),
        nkCommitment: FfiConverterString.readFromCursor(c)
      };
    }
    writeIntoCursor(value, c) {
      FfiConverterBool.writeIntoCursor(value.isEphemeral, c);
      FfiConverterTypeQuantity.writeIntoCursor(value.quantity, c);
      FfiConverterString.writeIntoCursor(value.logicRef, c);
      FfiConverterString.writeIntoCursor(value.labelRef, c);
      FfiConverterString.writeIntoCursor(value.valueRef, c);
      FfiConverterString.writeIntoCursor(value.nonce, c);
      FfiConverterString.writeIntoCursor(value.randSeed, c);
      FfiConverterString.writeIntoCursor(value.nkCommitment, c);
    }
    allocationSize(value) {
      return FfiConverterBool.allocationSize(value.isEphemeral) + FfiConverterTypeQuantity.allocationSize(value.quantity) + FfiConverterString.allocationSize(value.logicRef) + FfiConverterString.allocationSize(value.labelRef) + FfiConverterString.allocationSize(value.valueRef) + FfiConverterString.allocationSize(value.nonce) + FfiConverterString.allocationSize(value.randSeed) + FfiConverterString.allocationSize(value.nkCommitment);
    }
  }
  return new FFIConverter();
})();
var ResourceProps = (() => {
  const defaults = () => ({});
  const create = uniffiCreateRecord(defaults);
  return Object.freeze({
    create,
    new: create,
    defaults: () => Object.freeze(defaults())
  });
})();
var FfiConverterTypeResourceProps = (() => {
  class FFIConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      return {
        isEphemeral: FfiConverterBool.readFromCursor(c),
        quantity: FfiConverterTypeQuantity.readFromCursor(c),
        logicRef: FfiConverterString.readFromCursor(c),
        labelRef: FfiConverterString.readFromCursor(c),
        valueRef: FfiConverterString.readFromCursor(c),
        nonce: FfiConverterString.readFromCursor(c),
        randSeed: FfiConverterString.readFromCursor(c),
        nkCommitment: FfiConverterString.readFromCursor(c)
      };
    }
    writeIntoCursor(value, c) {
      FfiConverterBool.writeIntoCursor(value.isEphemeral, c);
      FfiConverterTypeQuantity.writeIntoCursor(value.quantity, c);
      FfiConverterString.writeIntoCursor(value.logicRef, c);
      FfiConverterString.writeIntoCursor(value.labelRef, c);
      FfiConverterString.writeIntoCursor(value.valueRef, c);
      FfiConverterString.writeIntoCursor(value.nonce, c);
      FfiConverterString.writeIntoCursor(value.randSeed, c);
      FfiConverterString.writeIntoCursor(value.nkCommitment, c);
    }
    allocationSize(value) {
      return FfiConverterBool.allocationSize(value.isEphemeral) + FfiConverterTypeQuantity.allocationSize(value.quantity) + FfiConverterString.allocationSize(value.logicRef) + FfiConverterString.allocationSize(value.labelRef) + FfiConverterString.allocationSize(value.valueRef) + FfiConverterString.allocationSize(value.nonce) + FfiConverterString.allocationSize(value.randSeed) + FfiConverterString.allocationSize(value.nkCommitment);
    }
  }
  return new FFIConverter();
})();
var BindingsError = (() => {
  class Generic extends UniffiError {
    /**
    * @private
    * This field is private and should not be used.
    */
    [uniffiTypeNameSymbol] = "BindingsError";
    /**
    * @private
    * This field is private and should not be used.
    */
    [variantOrdinalSymbol] = 1;
    tag = "Generic";
    constructor(message) {
      super("BindingsError", "Generic", message);
    }
    static instanceOf(e) {
      return instanceOf(e) && e[variantOrdinalSymbol] === 1;
    }
  }
  function instanceOf(e) {
    return e[uniffiTypeNameSymbol] === "BindingsError";
  }
  return {
    Generic,
    instanceOf
  };
})();
var FfiConverterTypeBindingsError = (() => {
  class FfiConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      switch (c.readI32()) {
        case 1:
          return new BindingsError.Generic(FfiConverterString.readFromCursor(c));
        default:
          throw new UniffiInternalError.UnexpectedEnumCase();
      }
    }
    writeIntoCursor(value, c) {
      const index = value[variantOrdinalSymbol];
      c.writeI32(index);
    }
    allocationSize(value) {
      return 4;
    }
  }
  return new FfiConverter();
})();
var Digest = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "Digest";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(bytes) {
    super();
    const pointer = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_digest_new(FfiConverterUint8Array.lower(bytes, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeDigestObjectFactory.bless(pointer);
  }
  static fromBytes(bytes) {
    return FfiConverterTypeDigest.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_digest_from_bytes(FfiConverterUint8Array.lower(bytes, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  static fromHex(hex) {
    return FfiConverterTypeDigest.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_digest_from_hex(FfiConverterString.lower(hex, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  static zero() {
    return FfiConverterTypeDigest.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_digest_zero(callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  toBytes() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_digest_to_bytes(uniffiTypeDigestObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toHex() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_digest_to_hex(uniffiTypeDigestObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeDigestObjectFactory.pointer(this);
      uniffiTypeDigestObjectFactory.freePointer(pointer);
      uniffiTypeDigestObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeDigestObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeDigestObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeDigestObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(Digest.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "Digest";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        markDestroyed: () => void 0
      };
      if (registry) registry.register(ptr, p, ptr);
      return ptr;
    },
    unbless(ptr_) {
      if (registry) registry.unregister(ptr_);
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) throw new UniffiInternalError.UnexpectedNullPointer();
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_digest(pointer, callStatus), FfiConverterString.lift);
    },
    freePointer(pointer) {
      uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_digest(pointer, callStatus), FfiConverterString.lift);
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "Digest";
    }
  };
})();
var FfiConverterTypeDigest = new FfiConverterObject(uniffiTypeDigestObjectFactory);
var ActionTree = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "ActionTree";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(leaves) {
    super();
    const pointer = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_actiontree_new(FfiConverterSequenceTypeDigest.lower(leaves, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeActionTreeObjectFactory.bless(pointer);
  }
  root() {
    return FfiConverterTypeDigest.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_actiontree_root(uniffiTypeActionTreeObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  /**
  * Returns hex string representing the actionTreeRoot bytes needed for
  * Permit2 signing.
  */
  toWitness() {
    const __rb = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_actiontree_to_witness(uniffiTypeActionTreeObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeActionTreeObjectFactory.pointer(this);
      uniffiTypeActionTreeObjectFactory.freePointer(pointer);
      uniffiTypeActionTreeObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeActionTreeObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeActionTreeObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeActionTreeObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(ActionTree.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "ActionTree";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        markDestroyed: () => void 0
      };
      if (registry) registry.register(ptr, p, ptr);
      return ptr;
    },
    unbless(ptr_) {
      if (registry) registry.unregister(ptr_);
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) throw new UniffiInternalError.UnexpectedNullPointer();
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_actiontree(pointer, callStatus), FfiConverterString.lift);
    },
    freePointer(pointer) {
      uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_actiontree(pointer, callStatus), FfiConverterString.lift);
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "ActionTree";
    }
  };
})();
var FfiConverterTypeActionTree = new FfiConverterObject(uniffiTypeActionTreeObjectFactory);
var AuthoritySignature = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "AuthoritySignature";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(pointer) {
    super();
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeAuthoritySignatureObjectFactory.bless(pointer);
  }
  static fromBytes(bytes) {
    return FfiConverterTypeAuthoritySignature.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_authoritysignature_from_bytes(FfiConverterUint8Array.lower(bytes, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  toBytes() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_authoritysignature_to_bytes(uniffiTypeAuthoritySignatureObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeAuthoritySignatureObjectFactory.pointer(this);
      uniffiTypeAuthoritySignatureObjectFactory.freePointer(pointer);
      uniffiTypeAuthoritySignatureObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeAuthoritySignatureObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeAuthoritySignatureObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeAuthoritySignatureObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(AuthoritySignature.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "AuthoritySignature";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        markDestroyed: () => void 0
      };
      if (registry) registry.register(ptr, p, ptr);
      return ptr;
    },
    unbless(ptr_) {
      if (registry) registry.unregister(ptr_);
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) throw new UniffiInternalError.UnexpectedNullPointer();
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_authoritysignature(pointer, callStatus), FfiConverterString.lift);
    },
    freePointer(pointer) {
      uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_authoritysignature(pointer, callStatus), FfiConverterString.lift);
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "AuthoritySignature";
    }
  };
})();
var FfiConverterTypeAuthoritySignature = new FfiConverterObject(uniffiTypeAuthoritySignatureObjectFactory);
var AuthoritySigningKey = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "AuthoritySigningKey";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor() {
    super();
    const pointer = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_new(callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeAuthoritySigningKeyObjectFactory.bless(pointer);
  }
  static fromBytes(bytes) {
    return FfiConverterTypeAuthoritySigningKey.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_from_bytes(FfiConverterUint8Array.lower(bytes, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  authorize(domain, actionTree) {
    return FfiConverterTypeAuthoritySignature.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_authorize(uniffiTypeAuthoritySigningKeyObjectFactory.clonePointer(this), FfiConverterString.lower(domain, nativeModule().rustbuffer_alloc), FfiConverterTypeActionTree.lower(actionTree, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  sign(domain, message) {
    return FfiConverterTypeAuthoritySignature.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_sign(uniffiTypeAuthoritySigningKeyObjectFactory.clonePointer(this), FfiConverterString.lower(domain, nativeModule().rustbuffer_alloc), FfiConverterUint8Array.lower(message, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  toBytes() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_to_bytes(uniffiTypeAuthoritySigningKeyObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeAuthoritySigningKeyObjectFactory.pointer(this);
      uniffiTypeAuthoritySigningKeyObjectFactory.freePointer(pointer);
      uniffiTypeAuthoritySigningKeyObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeAuthoritySigningKeyObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeAuthoritySigningKeyObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeAuthoritySigningKeyObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(AuthoritySigningKey.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "AuthoritySigningKey";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        markDestroyed: () => void 0
      };
      if (registry) registry.register(ptr, p, ptr);
      return ptr;
    },
    unbless(ptr_) {
      if (registry) registry.unregister(ptr_);
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) throw new UniffiInternalError.UnexpectedNullPointer();
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_authoritysigningkey(pointer, callStatus), FfiConverterString.lift);
    },
    freePointer(pointer) {
      uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_authoritysigningkey(pointer, callStatus), FfiConverterString.lift);
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "AuthoritySigningKey";
    }
  };
})();
var FfiConverterTypeAuthoritySigningKey = new FfiConverterObject(uniffiTypeAuthoritySigningKeyObjectFactory);
var AuthorityVerifyingKey = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "AuthorityVerifyingKey";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(pkBytes) {
    super();
    const pointer = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_new(FfiConverterUint8Array.lower(pkBytes, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeAuthorityVerifyingKeyObjectFactory.bless(pointer);
  }
  static fromHex(pkHex) {
    return FfiConverterTypeAuthorityVerifyingKey.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_hex(FfiConverterString.lower(pkHex, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  static fromSigningKey(signingKey) {
    return FfiConverterTypeAuthorityVerifyingKey.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_signing_key(FfiConverterTypeAuthoritySigningKey.lower(signingKey, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  toBytes() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_to_bytes(uniffiTypeAuthorityVerifyingKeyObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  verify(domain, message, signature) {
    uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      nativeModule().ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_verify(uniffiTypeAuthorityVerifyingKeyObjectFactory.clonePointer(this), FfiConverterString.lower(domain, nativeModule().rustbuffer_alloc), FfiConverterUint8Array.lower(message, nativeModule().rustbuffer_alloc), FfiConverterTypeAuthoritySignature.lower(signature, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeAuthorityVerifyingKeyObjectFactory.pointer(this);
      uniffiTypeAuthorityVerifyingKeyObjectFactory.freePointer(pointer);
      uniffiTypeAuthorityVerifyingKeyObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeAuthorityVerifyingKeyObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeAuthorityVerifyingKeyObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeAuthorityVerifyingKeyObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(AuthorityVerifyingKey.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "AuthorityVerifyingKey";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        markDestroyed: () => void 0
      };
      if (registry) registry.register(ptr, p, ptr);
      return ptr;
    },
    unbless(ptr_) {
      if (registry) registry.unregister(ptr_);
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) throw new UniffiInternalError.UnexpectedNullPointer();
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_authorityverifyingkey(pointer, callStatus), FfiConverterString.lift);
    },
    freePointer(pointer) {
      uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_authorityverifyingkey(pointer, callStatus), FfiConverterString.lift);
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "AuthorityVerifyingKey";
    }
  };
})();
var FfiConverterTypeAuthorityVerifyingKey = new FfiConverterObject(uniffiTypeAuthorityVerifyingKeyObjectFactory);
var PublicKey = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "PublicKey";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(bytes) {
    super();
    const pointer = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_publickey_new(FfiConverterUint8Array.lower(bytes, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypePublicKeyObjectFactory.bless(pointer);
  }
  static fromAffinePointBytes(bytes) {
    return FfiConverterTypePublicKey.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_affine_point_bytes(FfiConverterUint8Array.lower(bytes, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  static fromBase64(pkB64) {
    return FfiConverterTypePublicKey.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_base64(FfiConverterString.lower(pkB64, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  static fromHex(pkHex) {
    return FfiConverterTypePublicKey.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_hex(FfiConverterString.lower(pkHex, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  encode() {
    const __rb = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_publickey_encode(uniffiTypePublicKeyObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toAffinePointBytes() {
    const __rb = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_publickey_to_affine_point_bytes(uniffiTypePublicKeyObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toBase64() {
    const __rb = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_publickey_to_base64(uniffiTypePublicKeyObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toBytes() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_publickey_to_bytes(uniffiTypePublicKeyObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toHex() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_publickey_to_hex(uniffiTypePublicKeyObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypePublicKeyObjectFactory.pointer(this);
      uniffiTypePublicKeyObjectFactory.freePointer(pointer);
      uniffiTypePublicKeyObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypePublicKeyObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypePublicKeyObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypePublicKeyObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(PublicKey.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "PublicKey";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        markDestroyed: () => void 0
      };
      if (registry) registry.register(ptr, p, ptr);
      return ptr;
    },
    unbless(ptr_) {
      if (registry) registry.unregister(ptr_);
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) throw new UniffiInternalError.UnexpectedNullPointer();
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_publickey(pointer, callStatus), FfiConverterString.lift);
    },
    freePointer(pointer) {
      uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_publickey(pointer, callStatus), FfiConverterString.lift);
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "PublicKey";
    }
  };
})();
var FfiConverterTypePublicKey = new FfiConverterObject(uniffiTypePublicKeyObjectFactory);
var SecretKey = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "SecretKey";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(bytes) {
    super();
    const pointer = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_secretkey_new(FfiConverterUint8Array.lower(bytes, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeSecretKeyObjectFactory.bless(pointer);
  }
  static fromBase64(skB64) {
    return FfiConverterTypeSecretKey.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_base64(FfiConverterString.lower(skB64, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  static fromBytes(bytes) {
    return FfiConverterTypeSecretKey.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_bytes(FfiConverterUint8Array.lower(bytes, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  static fromHex(skHex) {
    return FfiConverterTypeSecretKey.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_hex(FfiConverterString.lower(skHex, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  static random() {
    return FfiConverterTypeSecretKey.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_secretkey_random(callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  toBase64() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_secretkey_to_base64(uniffiTypeSecretKeyObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toBytes() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_secretkey_to_bytes(uniffiTypeSecretKeyObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toHex() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_secretkey_to_hex(uniffiTypeSecretKeyObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toPublicKey() {
    return FfiConverterTypePublicKey.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_secretkey_to_public_key(uniffiTypeSecretKeyObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeSecretKeyObjectFactory.pointer(this);
      uniffiTypeSecretKeyObjectFactory.freePointer(pointer);
      uniffiTypeSecretKeyObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeSecretKeyObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeSecretKeyObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeSecretKeyObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(SecretKey.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "SecretKey";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        markDestroyed: () => void 0
      };
      if (registry) registry.register(ptr, p, ptr);
      return ptr;
    },
    unbless(ptr_) {
      if (registry) registry.unregister(ptr_);
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) throw new UniffiInternalError.UnexpectedNullPointer();
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_secretkey(pointer, callStatus), FfiConverterString.lift);
    },
    freePointer(pointer) {
      uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_secretkey(pointer, callStatus), FfiConverterString.lift);
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "SecretKey";
    }
  };
})();
var FfiConverterTypeSecretKey = new FfiConverterObject(uniffiTypeSecretKeyObjectFactory);
var Ciphertext = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "Ciphertext";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(pointer) {
    super();
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeCiphertextObjectFactory.bless(pointer);
  }
  static encrypt(message, receiverPk, senderSk) {
    return FfiConverterTypeCiphertext.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_encrypt(FfiConverterUint8Array.lower(message, nativeModule().rustbuffer_alloc), FfiConverterTypePublicKey.lower(receiverPk, nativeModule().rustbuffer_alloc), FfiConverterTypeSecretKey.lower(senderSk, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  static fromBytes(bytes) {
    return FfiConverterTypeCiphertext.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_bytes(FfiConverterUint8Array.lower(bytes, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  static fromWords(words) {
    return FfiConverterTypeCiphertext.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_words(FfiConverterSequenceUInt32.lower(words, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  asWords() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_ciphertext_as_words(uniffiTypeCiphertextObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterSequenceUInt32.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  decrypt(sk) {
    const __rb = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_ciphertext_decrypt(uniffiTypeCiphertextObjectFactory.clonePointer(this), FfiConverterTypeSecretKey.lower(sk, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  inner() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_ciphertext_inner(uniffiTypeCiphertextObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toJson() {
    const __rb = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_ciphertext_to_json(uniffiTypeCiphertextObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeCiphertextObjectFactory.pointer(this);
      uniffiTypeCiphertextObjectFactory.freePointer(pointer);
      uniffiTypeCiphertextObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeCiphertextObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeCiphertextObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeCiphertextObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(Ciphertext.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "Ciphertext";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        markDestroyed: () => void 0
      };
      if (registry) registry.register(ptr, p, ptr);
      return ptr;
    },
    unbless(ptr_) {
      if (registry) registry.unregister(ptr_);
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) throw new UniffiInternalError.UnexpectedNullPointer();
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_ciphertext(pointer, callStatus), FfiConverterString.lift);
    },
    freePointer(pointer) {
      uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_ciphertext(pointer, callStatus), FfiConverterString.lift);
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "Ciphertext";
    }
  };
})();
var FfiConverterTypeCiphertext = new FfiConverterObject(uniffiTypeCiphertextObjectFactory);
var Keypair = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "Keypair";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(skBytes, pkBytes) {
    super();
    const pointer = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_keypair_new(FfiConverterUint8Array.lower(skBytes, nativeModule().rustbuffer_alloc), FfiConverterUint8Array.lower(pkBytes, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeKeypairObjectFactory.bless(pointer);
  }
  static decode(encoded) {
    return FfiConverterTypeKeypair.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_keypair_decode(FfiConverterTypeEncodedKeypair.lower(encoded, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  static deserialize(bytes) {
    return FfiConverterTypeKeypair.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_keypair_deserialize(FfiConverterUint8Array.lower(bytes, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  static random() {
    return FfiConverterTypeKeypair.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_keypair_random(callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  encode() {
    const __rb = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_keypair_encode(uniffiTypeKeypairObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterTypeEncodedKeypair.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  pk() {
    return FfiConverterTypePublicKey.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_keypair_pk(uniffiTypeKeypairObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  serialize() {
    const __rb = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_keypair_serialize(uniffiTypeKeypairObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  sk() {
    return FfiConverterTypeSecretKey.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_keypair_sk(uniffiTypeKeypairObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeKeypairObjectFactory.pointer(this);
      uniffiTypeKeypairObjectFactory.freePointer(pointer);
      uniffiTypeKeypairObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeKeypairObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeKeypairObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeKeypairObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(Keypair.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "Keypair";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        markDestroyed: () => void 0
      };
      if (registry) registry.register(ptr, p, ptr);
      return ptr;
    },
    unbless(ptr_) {
      if (registry) registry.unregister(ptr_);
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) throw new UniffiInternalError.UnexpectedNullPointer();
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_keypair(pointer, callStatus), FfiConverterString.lift);
    },
    freePointer(pointer) {
      uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_keypair(pointer, callStatus), FfiConverterString.lift);
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "Keypair";
    }
  };
})();
var FfiConverterTypeKeypair = new FfiConverterObject(uniffiTypeKeypairObjectFactory);
var NullifierKeyCommitment = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "NullifierKeyCommitment";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(nkCmtBytes) {
    super();
    const pointer = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_new(FfiConverterUint8Array.lower(nkCmtBytes, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeNullifierKeyCommitmentObjectFactory.bless(pointer);
  }
  static fromBase64(encoded) {
    return FfiConverterTypeNullifierKeyCommitment.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_from_base64(FfiConverterString.lower(encoded, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  inner() {
    return FfiConverterTypeDigest.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_inner(uniffiTypeNullifierKeyCommitmentObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  toBase64() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_to_base64(uniffiTypeNullifierKeyCommitmentObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeNullifierKeyCommitmentObjectFactory.pointer(this);
      uniffiTypeNullifierKeyCommitmentObjectFactory.freePointer(pointer);
      uniffiTypeNullifierKeyCommitmentObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeNullifierKeyCommitmentObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeNullifierKeyCommitmentObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeNullifierKeyCommitmentObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(NullifierKeyCommitment.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "NullifierKeyCommitment";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        markDestroyed: () => void 0
      };
      if (registry) registry.register(ptr, p, ptr);
      return ptr;
    },
    unbless(ptr_) {
      if (registry) registry.unregister(ptr_);
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) throw new UniffiInternalError.UnexpectedNullPointer();
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_nullifierkeycommitment(pointer, callStatus), FfiConverterString.lift);
    },
    freePointer(pointer) {
      uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_nullifierkeycommitment(pointer, callStatus), FfiConverterString.lift);
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "NullifierKeyCommitment";
    }
  };
})();
var FfiConverterTypeNullifierKeyCommitment = new FfiConverterObject(uniffiTypeNullifierKeyCommitmentObjectFactory);
var NullifierKey = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "NullifierKey";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(nkBytes) {
    super();
    const pointer = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_new(FfiConverterUint8Array.lower(nkBytes, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeNullifierKeyObjectFactory.bless(pointer);
  }
  static fromBase64(encoded) {
    return FfiConverterTypeNullifierKey.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_from_base64(FfiConverterString.lower(encoded, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  static zero() {
    return FfiConverterTypeNullifierKey.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_zero(callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  commit() {
    return FfiConverterTypeNullifierKeyCommitment.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkey_commit(uniffiTypeNullifierKeyObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  inner() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkey_inner(uniffiTypeNullifierKeyObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toBase64() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkey_to_base64(uniffiTypeNullifierKeyObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeNullifierKeyObjectFactory.pointer(this);
      uniffiTypeNullifierKeyObjectFactory.freePointer(pointer);
      uniffiTypeNullifierKeyObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeNullifierKeyObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeNullifierKeyObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeNullifierKeyObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(NullifierKey.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "NullifierKey";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        markDestroyed: () => void 0
      };
      if (registry) registry.register(ptr, p, ptr);
      return ptr;
    },
    unbless(ptr_) {
      if (registry) registry.unregister(ptr_);
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) throw new UniffiInternalError.UnexpectedNullPointer();
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_nullifierkey(pointer, callStatus), FfiConverterString.lift);
    },
    freePointer(pointer) {
      uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_nullifierkey(pointer, callStatus), FfiConverterString.lift);
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "NullifierKey";
    }
  };
})();
var FfiConverterTypeNullifierKey = new FfiConverterObject(uniffiTypeNullifierKeyObjectFactory);
var NullifierKeyPair = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "NullifierKeyPair";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(nk, cnk) {
    super();
    const pointer = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_new(FfiConverterTypeNullifierKey.lower(nk, nativeModule().rustbuffer_alloc), FfiConverterTypeNullifierKeyCommitment.lower(cnk, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeNullifierKeyPairObjectFactory.bless(pointer);
  }
  static decode(encoded) {
    return FfiConverterTypeNullifierKeyPair.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_decode(FfiConverterTypeEncodedNullifierKeyPair.lower(encoded, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  static fromJson(json) {
    return FfiConverterTypeNullifierKeyPair.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_from_json(FfiConverterString.lower(json, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  cnk() {
    return FfiConverterTypeNullifierKeyCommitment.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_cnk(uniffiTypeNullifierKeyPairObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  encode() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_encode(uniffiTypeNullifierKeyPairObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterTypeEncodedNullifierKeyPair.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  nk() {
    return FfiConverterTypeNullifierKey.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_nk(uniffiTypeNullifierKeyPairObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  toJson() {
    const __rb = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_to_json(uniffiTypeNullifierKeyPairObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeNullifierKeyPairObjectFactory.pointer(this);
      uniffiTypeNullifierKeyPairObjectFactory.freePointer(pointer);
      uniffiTypeNullifierKeyPairObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeNullifierKeyPairObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeNullifierKeyPairObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeNullifierKeyPairObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(NullifierKeyPair.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "NullifierKeyPair";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        markDestroyed: () => void 0
      };
      if (registry) registry.register(ptr, p, ptr);
      return ptr;
    },
    unbless(ptr_) {
      if (registry) registry.unregister(ptr_);
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) throw new UniffiInternalError.UnexpectedNullPointer();
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_nullifierkeypair(pointer, callStatus), FfiConverterString.lift);
    },
    freePointer(pointer) {
      uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_nullifierkeypair(pointer, callStatus), FfiConverterString.lift);
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "NullifierKeyPair";
    }
  };
})();
var FfiConverterTypeNullifierKeyPair = new FfiConverterObject(uniffiTypeNullifierKeyPairObjectFactory);
var Resource = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "Resource";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(props) {
    super();
    const pointer = uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_resource_new(FfiConverterTypeResourceProps.lower(props, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeResourceObjectFactory.bless(pointer);
  }
  static create(logicRef, labelRef, quantity, valueRef, isEphemeral, nonce, nkCmt) {
    return FfiConverterTypeResource.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_resource_create(FfiConverterTypeDigest.lower(logicRef, nativeModule().rustbuffer_alloc), FfiConverterTypeDigest.lower(labelRef, nativeModule().rustbuffer_alloc), FfiConverterTypeQuantity.lower(quantity, nativeModule().rustbuffer_alloc), FfiConverterTypeDigest.lower(valueRef, nativeModule().rustbuffer_alloc), FfiConverterBool.lower(isEphemeral, nativeModule().rustbuffer_alloc), FfiConverterTypeDigest.lower(nonce, nativeModule().rustbuffer_alloc), FfiConverterTypeNullifierKeyCommitment.lower(nkCmt, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  static decode(encoded) {
    return FfiConverterTypeResource.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_resource_decode(FfiConverterTypeEncodedResource.lower(encoded, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  static fromBytes(bytes) {
    return FfiConverterTypeResource.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_resource_from_bytes(FfiConverterUint8Array.lower(bytes, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  commitment() {
    return FfiConverterTypeDigest.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_resource_commitment(uniffiTypeResourceObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  encode() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_resource_encode(uniffiTypeResourceObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterTypeEncodedResource.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  nullifier(nfKey) {
    return FfiConverterTypeDigest.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_resource_nullifier(uniffiTypeResourceObjectFactory.clonePointer(this), FfiConverterTypeNullifierKey.lower(nfKey, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  withNonce(nonce) {
    return FfiConverterTypeResource.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_resource_with_nonce(uniffiTypeResourceObjectFactory.clonePointer(this), FfiConverterTypeDigest.lower(nonce, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeResourceObjectFactory.pointer(this);
      uniffiTypeResourceObjectFactory.freePointer(pointer);
      uniffiTypeResourceObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeResourceObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeResourceObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeResourceObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(Resource.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "Resource";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        markDestroyed: () => void 0
      };
      if (registry) registry.register(ptr, p, ptr);
      return ptr;
    },
    unbless(ptr_) {
      if (registry) registry.unregister(ptr_);
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) throw new UniffiInternalError.UnexpectedNullPointer();
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_resource(pointer, callStatus), FfiConverterString.lift);
    },
    freePointer(pointer) {
      uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_resource(pointer, callStatus), FfiConverterString.lift);
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "Resource";
    }
  };
})();
var FfiConverterTypeResource = new FfiConverterObject(uniffiTypeResourceObjectFactory);
var ResourceWithLabel = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "ResourceWithLabel";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(pointer) {
    super();
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeResourceWithLabelObjectFactory.bless(pointer);
  }
  static fromEncrypted(payload, skBytes) {
    return FfiConverterTypeResourceWithLabel.lift(uniffiCaller.rustCallWithError(FfiConverterTypeBindingsError.lift.bind(FfiConverterTypeBindingsError), (callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_resourcewithlabel_from_encrypted(FfiConverterUint8Array.lower(payload, nativeModule().rustbuffer_alloc), FfiConverterUint8Array.lower(skBytes, nativeModule().rustbuffer_alloc), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  /**
  * Get erc20_token_addr as hex
  */
  erc20TokenAddress() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_erc20_token_address(uniffiTypeResourceWithLabelObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  /**
  * Get forwarder as hex
  */
  forwarder() {
    const __rb = uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_forwarder(uniffiTypeResourceWithLabelObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString));
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  /**
  * Get resource instance
  */
  resource() {
    return FfiConverterTypeResource.lift(uniffiCaller.rustCall((callStatus) => {
      return nativeModule().ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_resource(uniffiTypeResourceWithLabelObjectFactory.clonePointer(this), callStatus);
    }, FfiConverterString.lift.bind(FfiConverterString)));
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeResourceWithLabelObjectFactory.pointer(this);
      uniffiTypeResourceWithLabelObjectFactory.freePointer(pointer);
      uniffiTypeResourceWithLabelObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeResourceWithLabelObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeResourceWithLabelObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeResourceWithLabelObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(ResourceWithLabel.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "ResourceWithLabel";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        markDestroyed: () => void 0
      };
      if (registry) registry.register(ptr, p, ptr);
      return ptr;
    },
    unbless(ptr_) {
      if (registry) registry.unregister(ptr_);
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) throw new UniffiInternalError.UnexpectedNullPointer();
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_resourcewithlabel(pointer, callStatus), FfiConverterString.lift);
    },
    freePointer(pointer) {
      uniffiCaller.rustCall((callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_resourcewithlabel(pointer, callStatus), FfiConverterString.lift);
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "ResourceWithLabel";
    }
  };
})();
var FfiConverterTypeResourceWithLabel = new FfiConverterObject(uniffiTypeResourceWithLabelObjectFactory);
var FfiConverterSequenceUInt32 = new FfiConverterArray(FfiConverterUInt32);
var FfiConverterSequenceTypeDigest = new FfiConverterArray(FfiConverterTypeDigest);
function uniffiEnsureInitialized() {
  const bindingsContractVersion = 30;
  const scaffoldingContractVersion = nativeModule().ubrn_ffi_arm_bindings_uniffi_contract_version();
  if (bindingsContractVersion !== scaffoldingContractVersion) throw new UniffiInternalError.ContractVersionMismatch(scaffoldingContractVersion, bindingsContractVersion);
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_func_derive_nonce_from_nullifiers() !== 49588) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_func_derive_nonce_from_nullifiers");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_func_hash_bytes() !== 12010) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_func_hash_bytes");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_func_random_bytes() !== 25592) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_func_random_bytes");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_actiontree_new() !== 8308) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_actiontree_new");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_actiontree_root() !== 4277) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_actiontree_root");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_actiontree_to_witness() !== 41950) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_actiontree_to_witness");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_authoritysignature_from_bytes() !== 62762) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_authoritysignature_from_bytes");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_authoritysignature_to_bytes() !== 59491) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_authoritysignature_to_bytes");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_from_bytes() !== 57042) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_authoritysigningkey_from_bytes");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_new() !== 11937) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_authoritysigningkey_new");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_authorize() !== 58764) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_authoritysigningkey_authorize");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_sign() !== 189) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_authoritysigningkey_sign");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_to_bytes() !== 23181) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_authoritysigningkey_to_bytes");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_hex() !== 55901) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_hex");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_signing_key() !== 30607) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_signing_key");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_new() !== 58643) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_new");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_to_bytes() !== 41135) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_authorityverifyingkey_to_bytes");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_verify() !== 34818) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_authorityverifyingkey_verify");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_encrypt() !== 48297) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_ciphertext_encrypt");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_bytes() !== 51413) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_ciphertext_from_bytes");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_words() !== 12786) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_ciphertext_from_words");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_ciphertext_as_words() !== 46752) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_ciphertext_as_words");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_ciphertext_decrypt() !== 31814) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_ciphertext_decrypt");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_ciphertext_inner() !== 56057) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_ciphertext_inner");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_ciphertext_to_json() !== 65336) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_ciphertext_to_json");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_bytes() !== 13076) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_digest_from_bytes");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_hex() !== 55766) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_digest_from_hex");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_digest_new() !== 47716) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_digest_new");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_digest_zero() !== 19889) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_digest_zero");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_digest_to_bytes() !== 16573) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_digest_to_bytes");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_digest_to_hex() !== 34186) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_digest_to_hex");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_keypair_decode() !== 47939) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_keypair_decode");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_keypair_deserialize() !== 28755) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_keypair_deserialize");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_keypair_new() !== 16185) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_keypair_new");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_keypair_random() !== 45846) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_keypair_random");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_keypair_encode() !== 55035) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_keypair_encode");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_keypair_pk() !== 39483) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_keypair_pk");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_keypair_serialize() !== 65097) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_keypair_serialize");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_keypair_sk() !== 5024) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_keypair_sk");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_from_base64() !== 44273) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_nullifierkey_from_base64");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_new() !== 30096) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_nullifierkey_new");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_zero() !== 25983) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_nullifierkey_zero");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_commit() !== 516) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkey_commit");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_inner() !== 16326) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkey_inner");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_to_base64() !== 61166) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkey_to_base64");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_from_base64() !== 3018) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_from_base64");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_new() !== 10279) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_new");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_inner() !== 48580) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkeycommitment_inner");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_to_base64() !== 17593) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkeycommitment_to_base64");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_decode() !== 50241) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_nullifierkeypair_decode");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_from_json() !== 31767) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_nullifierkeypair_from_json");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_new() !== 15592) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_nullifierkeypair_new");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_cnk() !== 27620) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkeypair_cnk");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_encode() !== 3036) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkeypair_encode");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_nk() !== 31019) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkeypair_nk");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_to_json() !== 50254) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkeypair_to_json");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_affine_point_bytes() !== 20593) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_publickey_from_affine_point_bytes");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_base64() !== 51732) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_publickey_from_base64");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_hex() !== 30240) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_publickey_from_hex");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_publickey_new() !== 29576) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_publickey_new");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_publickey_encode() !== 11) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_publickey_encode");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_publickey_to_affine_point_bytes() !== 61) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_publickey_to_affine_point_bytes");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_publickey_to_base64() !== 31538) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_publickey_to_base64");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_publickey_to_bytes() !== 32286) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_publickey_to_bytes");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_publickey_to_hex() !== 10650) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_publickey_to_hex");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_resource_create() !== 55106) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_resource_create");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_resource_decode() !== 63676) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_resource_decode");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_resource_from_bytes() !== 45177) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_resource_from_bytes");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_resource_new() !== 1506) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_resource_new");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_resource_commitment() !== 60291) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_resource_commitment");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_resource_encode() !== 20968) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_resource_encode");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_resource_nullifier() !== 46041) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_resource_nullifier");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_resource_with_nonce() !== 44252) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_resource_with_nonce");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_resourcewithlabel_from_encrypted() !== 13373) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_resourcewithlabel_from_encrypted");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_erc20_token_address() !== 10894) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_resourcewithlabel_erc20_token_address");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_forwarder() !== 19037) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_resourcewithlabel_forwarder");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_resource() !== 39526) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_resourcewithlabel_resource");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_base64() !== 30642) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_secretkey_from_base64");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_bytes() !== 63179) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_secretkey_from_bytes");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_hex() !== 27792) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_secretkey_from_hex");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_new() !== 23755) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_secretkey_new");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_random() !== 13896) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_secretkey_random");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_base64() !== 20228) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_secretkey_to_base64");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_bytes() !== 37996) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_secretkey_to_bytes");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_hex() !== 16841) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_secretkey_to_hex");
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_public_key() !== 42512) throw new UniffiInternalError.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_secretkey_to_public_key");
}
var arm_bindings_default = Object.freeze({
  initialize: uniffiEnsureInitialized,
  converters: {
    FfiConverterTypeActionTree,
    FfiConverterTypeAuthoritySignature,
    FfiConverterTypeAuthoritySigningKey,
    FfiConverterTypeAuthorityVerifyingKey,
    FfiConverterTypeBindingsError,
    FfiConverterTypeCiphertext,
    FfiConverterTypeDigest,
    FfiConverterTypeEncodedKeypair,
    FfiConverterTypeEncodedNullifierKeyPair,
    FfiConverterTypeEncodedResource,
    FfiConverterTypeKeypair,
    FfiConverterTypeNullifierKey,
    FfiConverterTypeNullifierKeyCommitment,
    FfiConverterTypeNullifierKeyPair,
    FfiConverterTypePublicKey,
    FfiConverterTypeQuantity,
    FfiConverterTypeResource,
    FfiConverterTypeResourceProps,
    FfiConverterTypeResourceWithLabel,
    FfiConverterTypeSecretKey
  }
});
async function initArmBindings() {
  await __wbg_init({ module_or_path: new URL("../../generated/web/wasm-bindgen/index_bg.wasm", import.meta.url) });
  arm_bindings_default.initialize();
}

// node_modules/@anomaorg/anoma-app-sdk/dist/index.js
init_sha2();
init_utils();

// node_modules/base-x/src/esm/index.js
function base(ALPHABET2) {
  if (ALPHABET2.length >= 255) {
    throw new TypeError("Alphabet too long");
  }
  const BASE_MAP = new Uint8Array(256);
  for (let j = 0; j < BASE_MAP.length; j++) {
    BASE_MAP[j] = 255;
  }
  for (let i = 0; i < ALPHABET2.length; i++) {
    const x = ALPHABET2.charAt(i);
    const xc = x.charCodeAt(0);
    if (BASE_MAP[xc] !== 255) {
      throw new TypeError(x + " is ambiguous");
    }
    BASE_MAP[xc] = i;
  }
  const BASE = ALPHABET2.length;
  const LEADER = ALPHABET2.charAt(0);
  const FACTOR = Math.log(BASE) / Math.log(256);
  const iFACTOR = Math.log(256) / Math.log(BASE);
  function encode(source) {
    if (source instanceof Uint8Array) {
    } else if (ArrayBuffer.isView(source)) {
      source = new Uint8Array(source.buffer, source.byteOffset, source.byteLength);
    } else if (Array.isArray(source)) {
      source = Uint8Array.from(source);
    }
    if (!(source instanceof Uint8Array)) {
      throw new TypeError("Expected Uint8Array");
    }
    if (source.length === 0) {
      return "";
    }
    let zeroes = 0;
    let length = 0;
    let pbegin = 0;
    const pend = source.length;
    while (pbegin !== pend && source[pbegin] === 0) {
      pbegin++;
      zeroes++;
    }
    const size2 = (pend - pbegin) * iFACTOR + 1 >>> 0;
    const b58 = new Uint8Array(size2);
    while (pbegin !== pend) {
      let carry = source[pbegin];
      let i = 0;
      for (let it1 = size2 - 1; (carry !== 0 || i < length) && it1 !== -1; it1--, i++) {
        carry += 256 * b58[it1] >>> 0;
        b58[it1] = carry % BASE >>> 0;
        carry = carry / BASE >>> 0;
      }
      if (carry !== 0) {
        throw new Error("Non-zero carry");
      }
      length = i;
      pbegin++;
    }
    let it2 = size2 - length;
    while (it2 !== size2 && b58[it2] === 0) {
      it2++;
    }
    let str = LEADER.repeat(zeroes);
    for (; it2 < size2; ++it2) {
      str += ALPHABET2.charAt(b58[it2]);
    }
    return str;
  }
  function decodeUnsafe(source) {
    if (typeof source !== "string") {
      throw new TypeError("Expected String");
    }
    if (source.length === 0) {
      return new Uint8Array();
    }
    let psz = 0;
    let zeroes = 0;
    let length = 0;
    while (source[psz] === LEADER) {
      zeroes++;
      psz++;
    }
    const size2 = (source.length - psz) * FACTOR + 1 >>> 0;
    const b256 = new Uint8Array(size2);
    while (psz < source.length) {
      const charCode = source.charCodeAt(psz);
      if (charCode > 255) {
        return;
      }
      let carry = BASE_MAP[charCode];
      if (carry === 255) {
        return;
      }
      let i = 0;
      for (let it3 = size2 - 1; (carry !== 0 || i < length) && it3 !== -1; it3--, i++) {
        carry += BASE * b256[it3] >>> 0;
        b256[it3] = carry % 256 >>> 0;
        carry = carry / 256 >>> 0;
      }
      if (carry !== 0) {
        throw new Error("Non-zero carry");
      }
      length = i;
      psz++;
    }
    let it4 = size2 - length;
    while (it4 !== size2 && b256[it4] === 0) {
      it4++;
    }
    const vch = new Uint8Array(zeroes + (size2 - it4));
    let j = zeroes;
    while (it4 !== size2) {
      vch[j++] = b256[it4++];
    }
    return vch;
  }
  function decode(string) {
    const buffer = decodeUnsafe(string);
    if (buffer) {
      return buffer;
    }
    throw new Error("Non-base" + BASE + " character");
  }
  return {
    encode,
    decodeUnsafe,
    decode
  };
}
var esm_default = base;

// node_modules/bs58/src/esm/index.js
var ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var esm_default2 = esm_default(ALPHABET);

// node_modules/@anomaorg/anoma-app-sdk/dist/index.js
var import_crc_32 = __toESM(require_crc32(), 1);
init_hmac();

// node_modules/@noble/secp256k1/index.js
var secp256k1_CURVE = {
  p: 0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn,
  n: 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n,
  h: 1n,
  a: 0n,
  b: 7n,
  Gx: 0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,
  Gy: 0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n
};
var { p: P, n: N, Gx, Gy, b: _b } = secp256k1_CURVE;
var L = 32;
var L2 = 64;
var lengths = {
  publicKey: L + 1,
  publicKeyUncompressed: L2 + 1,
  signature: L2,
  seed: L + L / 2
};
var captureTrace = (...args) => {
  if ("captureStackTrace" in Error && typeof Error.captureStackTrace === "function") {
    Error.captureStackTrace(...args);
  }
};
var err = (message = "") => {
  const e = new Error(message);
  captureTrace(e, err);
  throw e;
};
var isBig = (n) => typeof n === "bigint";
var isStr = (s) => typeof s === "string";
var isBytes3 = (a) => a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
var abytes3 = (value, length, title = "") => {
  const bytes = isBytes3(value);
  const len = value?.length;
  const needsLen = length !== void 0;
  if (!bytes || needsLen && len !== length) {
    const prefix = title && `"${title}" `;
    const ofLen = needsLen ? ` of length ${length}` : "";
    const got = bytes ? `length=${len}` : `type=${typeof value}`;
    err(prefix + "expected Uint8Array" + ofLen + ", got " + got);
  }
  return value;
};
var u8n = (len) => new Uint8Array(len);
var padh = (n, pad2) => n.toString(16).padStart(pad2, "0");
var bytesToHex2 = (b) => Array.from(abytes3(b)).map((e) => padh(e, 2)).join("");
var C = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
var _ch = (ch) => {
  if (ch >= C._0 && ch <= C._9)
    return ch - C._0;
  if (ch >= C.A && ch <= C.F)
    return ch - (C.A - 10);
  if (ch >= C.a && ch <= C.f)
    return ch - (C.a - 10);
  return;
};
var hexToBytes2 = (hex) => {
  const e = "hex invalid";
  if (!isStr(hex))
    return err(e);
  const hl = hex.length;
  const al = hl / 2;
  if (hl % 2)
    return err(e);
  const array = u8n(al);
  for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
    const n1 = _ch(hex.charCodeAt(hi));
    const n2 = _ch(hex.charCodeAt(hi + 1));
    if (n1 === void 0 || n2 === void 0)
      return err(e);
    array[ai] = n1 * 16 + n2;
  }
  return array;
};
var cr = () => globalThis?.crypto;
var subtle = () => cr()?.subtle ?? err("crypto.subtle must be defined, consider polyfill");
var concatBytes = (...arrs) => {
  const r = u8n(arrs.reduce((sum, a) => sum + abytes3(a).length, 0));
  let pad2 = 0;
  arrs.forEach((a) => {
    r.set(a, pad2);
    pad2 += a.length;
  });
  return r;
};
var randomBytes2 = (len = L) => {
  const c = cr();
  return c.getRandomValues(u8n(len));
};
var big = BigInt;
var arange = (n, min, max, msg = "bad number: out of range") => isBig(n) && min <= n && n < max ? n : err(msg);
var M = (a, b = P) => {
  const r = a % b;
  return r >= 0n ? r : b + r;
};
var modN = (a) => M(a, N);
var invert = (num, md) => {
  if (num === 0n || md <= 0n)
    err("no inverse n=" + num + " mod=" + md);
  let a = M(num, md), b = md, x = 0n, y = 1n, u = 1n, v = 0n;
  while (a !== 0n) {
    const q = b / a, r = b % a;
    const m = x - u * q, n = y - v * q;
    b = a, a = r, x = u, y = v, u = m, v = n;
  }
  return b === 1n ? M(x, md) : err("no inverse");
};
var callHash = (name) => {
  const fn = hashes[name];
  if (typeof fn !== "function")
    err("hashes." + name + " not set");
  return fn;
};
var apoint = (p) => p instanceof Point ? p : err("Point expected");
var koblitz = (x) => M(M(x * x) * x + _b);
var FpIsValid = (n) => arange(n, 0n, P);
var FpIsValidNot0 = (n) => arange(n, 1n, P);
var FnIsValidNot0 = (n) => arange(n, 1n, N);
var isEven = (y) => (y & 1n) === 0n;
var u8of = (n) => Uint8Array.of(n);
var getPrefix = (y) => u8of(isEven(y) ? 2 : 3);
var lift_x = (x) => {
  const c = koblitz(FpIsValidNot0(x));
  let r = 1n;
  for (let num = c, e = (P + 1n) / 4n; e > 0n; e >>= 1n) {
    if (e & 1n)
      r = r * num % P;
    num = num * num % P;
  }
  return M(r * r) === c ? r : err("sqrt invalid");
};
var Point = class _Point {
  static BASE;
  static ZERO;
  X;
  Y;
  Z;
  constructor(X, Y, Z) {
    this.X = FpIsValid(X);
    this.Y = FpIsValidNot0(Y);
    this.Z = FpIsValid(Z);
    Object.freeze(this);
  }
  static CURVE() {
    return secp256k1_CURVE;
  }
  /** Create 3d xyz point from 2d xy. (0, 0) => (0, 1, 0), not (0, 0, 1) */
  static fromAffine(ap) {
    const { x, y } = ap;
    return x === 0n && y === 0n ? I : new _Point(x, y, 1n);
  }
  /** Convert Uint8Array or hex string to Point. */
  static fromBytes(bytes) {
    abytes3(bytes);
    const { publicKey: comp, publicKeyUncompressed: uncomp } = lengths;
    let p = void 0;
    const length = bytes.length;
    const head = bytes[0];
    const tail = bytes.subarray(1);
    const x = sliceBytesNumBE(tail, 0, L);
    if (length === comp && (head === 2 || head === 3)) {
      let y = lift_x(x);
      const evenY = isEven(y);
      const evenH = isEven(big(head));
      if (evenH !== evenY)
        y = M(-y);
      p = new _Point(x, y, 1n);
    }
    if (length === uncomp && head === 4)
      p = new _Point(x, sliceBytesNumBE(tail, L, L2), 1n);
    return p ? p.assertValidity() : err("bad point: not on curve");
  }
  static fromHex(hex) {
    return _Point.fromBytes(hexToBytes2(hex));
  }
  get x() {
    return this.toAffine().x;
  }
  get y() {
    return this.toAffine().y;
  }
  /** Equality check: compare points P&Q. */
  equals(other) {
    const { X: X1, Y: Y1, Z: Z1 } = this;
    const { X: X2, Y: Y2, Z: Z2 } = apoint(other);
    const X1Z2 = M(X1 * Z2);
    const X2Z1 = M(X2 * Z1);
    const Y1Z2 = M(Y1 * Z2);
    const Y2Z1 = M(Y2 * Z1);
    return X1Z2 === X2Z1 && Y1Z2 === Y2Z1;
  }
  is0() {
    return this.equals(I);
  }
  /** Flip point over y coordinate. */
  negate() {
    return new _Point(this.X, M(-this.Y), this.Z);
  }
  /** Point doubling: P+P, complete formula. */
  double() {
    return this.add(this);
  }
  /**
   * Point addition: P+Q, complete, exception-free formula
   * (Renes-Costello-Batina, algo 1 of [2015/1060](https://eprint.iacr.org/2015/1060)).
   * Cost: `12M + 0S + 3*a + 3*b3 + 23add`.
   */
  // prettier-ignore
  add(other) {
    const { X: X1, Y: Y1, Z: Z1 } = this;
    const { X: X2, Y: Y2, Z: Z2 } = apoint(other);
    const a = 0n;
    const b = _b;
    let X3 = 0n, Y3 = 0n, Z3 = 0n;
    const b3 = M(b * 3n);
    let t0 = M(X1 * X2), t1 = M(Y1 * Y2), t2 = M(Z1 * Z2), t3 = M(X1 + Y1);
    let t4 = M(X2 + Y2);
    t3 = M(t3 * t4);
    t4 = M(t0 + t1);
    t3 = M(t3 - t4);
    t4 = M(X1 + Z1);
    let t5 = M(X2 + Z2);
    t4 = M(t4 * t5);
    t5 = M(t0 + t2);
    t4 = M(t4 - t5);
    t5 = M(Y1 + Z1);
    X3 = M(Y2 + Z2);
    t5 = M(t5 * X3);
    X3 = M(t1 + t2);
    t5 = M(t5 - X3);
    Z3 = M(a * t4);
    X3 = M(b3 * t2);
    Z3 = M(X3 + Z3);
    X3 = M(t1 - Z3);
    Z3 = M(t1 + Z3);
    Y3 = M(X3 * Z3);
    t1 = M(t0 + t0);
    t1 = M(t1 + t0);
    t2 = M(a * t2);
    t4 = M(b3 * t4);
    t1 = M(t1 + t2);
    t2 = M(t0 - t2);
    t2 = M(a * t2);
    t4 = M(t4 + t2);
    t0 = M(t1 * t4);
    Y3 = M(Y3 + t0);
    t0 = M(t5 * t4);
    X3 = M(t3 * X3);
    X3 = M(X3 - t0);
    t0 = M(t3 * t1);
    Z3 = M(t5 * Z3);
    Z3 = M(Z3 + t0);
    return new _Point(X3, Y3, Z3);
  }
  subtract(other) {
    return this.add(apoint(other).negate());
  }
  /**
   * Point-by-scalar multiplication. Scalar must be in range 1 <= n < CURVE.n.
   * Uses {@link wNAF} for base point.
   * Uses fake point to mitigate side-channel leakage.
   * @param n scalar by which point is multiplied
   * @param safe safe mode guards against timing attacks; unsafe mode is faster
   */
  multiply(n, safe = true) {
    if (!safe && n === 0n)
      return I;
    FnIsValidNot0(n);
    if (n === 1n)
      return this;
    if (this.equals(G))
      return wNAF(n).p;
    let p = I;
    let f = G;
    for (let d = this; n > 0n; d = d.double(), n >>= 1n) {
      if (n & 1n)
        p = p.add(d);
      else if (safe)
        f = f.add(d);
    }
    return p;
  }
  multiplyUnsafe(scalar) {
    return this.multiply(scalar, false);
  }
  /** Convert point to 2d xy affine point. (X, Y, Z) ∋ (x=X/Z, y=Y/Z) */
  toAffine() {
    const { X: x, Y: y, Z: z } = this;
    if (this.equals(I))
      return { x: 0n, y: 0n };
    if (z === 1n)
      return { x, y };
    const iz = invert(z, P);
    if (M(z * iz) !== 1n)
      err("inverse invalid");
    return { x: M(x * iz), y: M(y * iz) };
  }
  /** Checks if the point is valid and on-curve. */
  assertValidity() {
    const { x, y } = this.toAffine();
    FpIsValidNot0(x);
    FpIsValidNot0(y);
    return M(y * y) === koblitz(x) ? this : err("bad point: not on curve");
  }
  /** Converts point to 33/65-byte Uint8Array. */
  toBytes(isCompressed = true) {
    const { x, y } = this.assertValidity().toAffine();
    const x32b = numTo32b(x);
    if (isCompressed)
      return concatBytes(getPrefix(y), x32b);
    return concatBytes(u8of(4), x32b, numTo32b(y));
  }
  toHex(isCompressed) {
    return bytesToHex2(this.toBytes(isCompressed));
  }
};
var G = new Point(Gx, Gy, 1n);
var I = new Point(0n, 1n, 0n);
Point.BASE = G;
Point.ZERO = I;
var bytesToNumBE = (b) => big("0x" + (bytesToHex2(b) || "0"));
var sliceBytesNumBE = (b, from, to) => bytesToNumBE(b.subarray(from, to));
var B256 = 2n ** 256n;
var numTo32b = (num) => hexToBytes2(padh(arange(num, 0n, B256), L2));
var secretKeyToScalar = (secretKey) => {
  const num = bytesToNumBE(abytes3(secretKey, L, "secret key"));
  return arange(num, 1n, N, "invalid secret key: outside of range");
};
var highS = (n) => n > N >> 1n;
var getPublicKey = (privKey, isCompressed = true) => {
  return G.multiply(secretKeyToScalar(privKey)).toBytes(isCompressed);
};
var assertRecoveryBit = (recovery) => {
  if (![0, 1, 2, 3].includes(recovery))
    err("recovery id must be valid and present");
};
var assertSigFormat = (format) => {
  if (format != null && !ALL_SIG.includes(format))
    err(`Signature format must be one of: ${ALL_SIG.join(", ")}`);
  if (format === SIG_DER)
    err('Signature format "der" is not supported: switch to noble-curves');
};
var assertSigLength = (sig, format = SIG_COMPACT) => {
  assertSigFormat(format);
  const SL = lengths.signature;
  const RL = SL + 1;
  let msg = `Signature format "${format}" expects Uint8Array with length `;
  if (format === SIG_COMPACT && sig.length !== SL)
    err(msg + SL);
  if (format === SIG_RECOVERED && sig.length !== RL)
    err(msg + RL);
};
var Signature = class _Signature {
  r;
  s;
  recovery;
  constructor(r, s, recovery) {
    this.r = FnIsValidNot0(r);
    this.s = FnIsValidNot0(s);
    if (recovery != null)
      this.recovery = recovery;
    Object.freeze(this);
  }
  static fromBytes(b, format = SIG_COMPACT) {
    assertSigLength(b, format);
    let rec;
    if (format === SIG_RECOVERED) {
      rec = b[0];
      b = b.subarray(1);
    }
    const r = sliceBytesNumBE(b, 0, L);
    const s = sliceBytesNumBE(b, L, L2);
    return new _Signature(r, s, rec);
  }
  addRecoveryBit(bit) {
    return new _Signature(this.r, this.s, bit);
  }
  hasHighS() {
    return highS(this.s);
  }
  toBytes(format = SIG_COMPACT) {
    const { r, s, recovery } = this;
    const res = concatBytes(numTo32b(r), numTo32b(s));
    if (format === SIG_RECOVERED) {
      assertRecoveryBit(recovery);
      return concatBytes(Uint8Array.of(recovery), res);
    }
    return res;
  }
};
var bits2int = (bytes) => {
  const delta = bytes.length * 8 - 256;
  if (delta > 1024)
    err("msg invalid");
  const num = bytesToNumBE(bytes);
  return delta > 0 ? num >> big(delta) : num;
};
var bits2int_modN = (bytes) => modN(bits2int(abytes3(bytes)));
var SIG_COMPACT = "compact";
var SIG_RECOVERED = "recovered";
var SIG_DER = "der";
var ALL_SIG = [SIG_COMPACT, SIG_RECOVERED, SIG_DER];
var defaultSignOpts = {
  lowS: true,
  prehash: true,
  format: SIG_COMPACT,
  extraEntropy: false
};
var _sha = "SHA-256";
var hashes = {
  hmacSha256Async: async (key, message) => {
    const s = subtle();
    const name = "HMAC";
    const k = await s.importKey("raw", key, { name, hash: { name: _sha } }, false, ["sign"]);
    return u8n(await s.sign(name, k, message));
  },
  hmacSha256: void 0,
  sha256Async: async (msg) => u8n(await subtle().digest(_sha, msg)),
  sha256: void 0
};
var prepMsg = (msg, opts, async_) => {
  abytes3(msg, void 0, "message");
  if (!opts.prehash)
    return msg;
  return async_ ? hashes.sha256Async(msg) : callHash("sha256")(msg);
};
var NULL = u8n(0);
var byte0 = u8of(0);
var byte1 = u8of(1);
var _maxDrbgIters = 1e3;
var _drbgErr = "drbg: tried max amount of iterations";
var hmacDrbgAsync = async (seed, pred) => {
  let v = u8n(L);
  let k = u8n(L);
  let i = 0;
  const reset = () => {
    v.fill(1);
    k.fill(0);
  };
  const h = (...b) => hashes.hmacSha256Async(k, concatBytes(v, ...b));
  const reseed = async (seed2 = NULL) => {
    k = await h(byte0, seed2);
    v = await h();
    if (seed2.length === 0)
      return;
    k = await h(byte1, seed2);
    v = await h();
  };
  const gen = async () => {
    if (i++ >= _maxDrbgIters)
      err(_drbgErr);
    v = await h();
    return v;
  };
  reset();
  await reseed(seed);
  let res = void 0;
  while (!(res = pred(await gen())))
    await reseed();
  reset();
  return res;
};
var _sign = (messageHash, secretKey, opts, hmacDrbg) => {
  let { lowS, extraEntropy } = opts;
  const int2octets = numTo32b;
  const h1i = bits2int_modN(messageHash);
  const h1o = int2octets(h1i);
  const d = secretKeyToScalar(secretKey);
  const seedArgs = [int2octets(d), h1o];
  if (extraEntropy != null && extraEntropy !== false) {
    const e = extraEntropy === true ? randomBytes2(L) : extraEntropy;
    seedArgs.push(abytes3(e, void 0, "extraEntropy"));
  }
  const seed = concatBytes(...seedArgs);
  const m = h1i;
  const k2sig = (kBytes) => {
    const k = bits2int(kBytes);
    if (!(1n <= k && k < N))
      return;
    const ik = invert(k, N);
    const q = G.multiply(k).toAffine();
    const r = modN(q.x);
    if (r === 0n)
      return;
    const s = modN(ik * modN(m + r * d));
    if (s === 0n)
      return;
    let recovery = (q.x === r ? 0 : 2) | Number(q.y & 1n);
    let normS = s;
    if (lowS && highS(s)) {
      normS = modN(-s);
      recovery ^= 1;
    }
    const sig = new Signature(r, normS, recovery);
    return sig.toBytes(opts.format);
  };
  return hmacDrbg(seed, k2sig);
};
var setDefaults = (opts) => {
  const res = {};
  Object.keys(defaultSignOpts).forEach((k) => {
    res[k] = opts[k] ?? defaultSignOpts[k];
  });
  return res;
};
var signAsync = async (message, secretKey, opts = {}) => {
  opts = setDefaults(opts);
  message = await prepMsg(message, opts, true);
  return _sign(message, secretKey, opts, hmacDrbgAsync);
};
var randomSecretKey = (seed = randomBytes2(lengths.seed)) => {
  abytes3(seed);
  if (seed.length < lengths.seed || seed.length > 1024)
    err("expected 40-1024b");
  const num = M(bytesToNumBE(seed), N - 1n);
  return numTo32b(num + 1n);
};
var createKeygen = (getPublicKey2) => (seed) => {
  const secretKey = randomSecretKey(seed);
  return { secretKey, publicKey: getPublicKey2(secretKey) };
};
var keygen = createKeygen(getPublicKey);
var extpubSchnorr = (priv) => {
  const d_ = secretKeyToScalar(priv);
  const p = G.multiply(d_);
  const { x, y } = p.assertValidity().toAffine();
  const d = isEven(y) ? d_ : modN(-d_);
  const px = numTo32b(x);
  return { d, px };
};
var pubSchnorr = (secretKey) => {
  return extpubSchnorr(secretKey).px;
};
var keygenSchnorr = createKeygen(pubSchnorr);
var W = 8;
var scalarBits = 256;
var pwindows = Math.ceil(scalarBits / W) + 1;
var pwindowSize = 2 ** (W - 1);
var precompute = () => {
  const points = [];
  let p = G;
  let b = p;
  for (let w = 0; w < pwindows; w++) {
    b = p;
    points.push(b);
    for (let i = 1; i < pwindowSize; i++) {
      b = b.add(p);
      points.push(b);
    }
    p = b.double();
  }
  return points;
};
var Gpows = void 0;
var ctneg = (cnd, p) => {
  const n = p.negate();
  return cnd ? n : p;
};
var wNAF = (n) => {
  const comp = Gpows || (Gpows = precompute());
  let p = I;
  let f = G;
  const pow_2_w = 2 ** W;
  const maxNum = pow_2_w;
  const mask = big(pow_2_w - 1);
  const shiftBy = big(W);
  for (let w = 0; w < pwindows; w++) {
    let wbits = Number(n & mask);
    n >>= shiftBy;
    if (wbits > pwindowSize) {
      wbits -= maxNum;
      n += 1n;
    }
    const off = w * pwindowSize;
    const offF = off;
    const offP = off + Math.abs(wbits) - 1;
    const isEven2 = w % 2 !== 0;
    const isNeg = wbits < 0;
    if (wbits === 0) {
      f = f.add(ctneg(isEven2, comp[offF]));
    } else {
      p = p.add(ctneg(isNeg, comp[offP]));
    }
  }
  if (n !== 0n)
    err("invalid wnaf");
  return { p, f };
};

// node_modules/@anomaorg/anoma-app-sdk/dist/index.js
var SALT = utf8ToBytes("anomapay-salt");
var INFO = utf8ToBytes("anomapay-storage");
var getCrc32 = (keyBytes) => {
  const crc = import_crc_32.default.buf(keyBytes) >>> 0;
  const bytes = new Uint8Array(4);
  new DataView(bytes.buffer).setUint32(0, crc);
  return bytes;
};
var areEqualsBytes = (a, b) => {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
};
var encodePayAddress = (key) => {
  const keyBytes = new Uint8Array([
    ...key.authorityPublicKey,
    ...key.discoveryPublicKey,
    ...key.encryptionPublicKey,
    ...key.nullifierKeyCommitment
  ]);
  const crcBytes = getCrc32(keyBytes);
  const payAddressBytes = new Uint8Array([...keyBytes, ...crcBytes]);
  return esm_default2.encode(payAddressBytes);
};
var decodePayAddress = (payAddress) => {
  if (!payAddress || payAddress.trim() === "") throw new Error("Pay address cannot be empty");
  const payAddressBytes = esm_default2.decode(payAddress);
  const expectedLength = 135;
  if (payAddressBytes.length !== expectedLength) throw new Error(`Invalid Pay Address: expected ${expectedLength} bytes, got ${payAddressBytes.length}`);
  let i = 0;
  const getSlice = (length) => payAddressBytes.slice(i, i += length);
  const authorityPublicKey = getSlice(33);
  const discoveryPublicKey = getSlice(33);
  const encryptionPublicKey = getSlice(33);
  const nullifierKeyCommitment = getSlice(32);
  const addressCrc = getSlice(4);
  const key = {
    authorityPublicKey,
    discoveryPublicKey,
    encryptionPublicKey,
    nullifierKeyCommitment
  };
  if (!areEqualsBytes(addressCrc, getCrc32(new Uint8Array([
    ...key.authorityPublicKey,
    ...key.discoveryPublicKey,
    ...key.encryptionPublicKey,
    ...key.nullifierKeyCommitment
  ])))) throw new Error("Invalid Pay Address: integrity check failed");
  return key;
};
function isValidPayAddress(payAddress) {
  try {
    decodePayAddress(payAddress);
    return true;
  } catch {
    return false;
  }
}
var PRFDomainMap = {
  Authority: "ANOMA_AUTHORITY_KEY",
  Nullifier: "ANOMA_NULLIFIER_KEY",
  Encryption: "ANOMA_STATIC_ENCRYPTION_KEY",
  Discovery: "ANOMA_STATIC_DISCOVERY_KEY",
  Storage: "ANOMA_STATIC_STORAGE_KEY"
};
var KeyPairBase = class {
  keys;
  static keysName = {
    privateKey: "privateKey",
    publicKey: "publicKey"
  };
  get keysName() {
    return this.constructor.keysName;
  }
  static derivePublicKey(_privateKey) {
    throw Error("Not implemented");
  }
  static create(_seed, _domain) {
    throw new Error("Not implemented");
  }
  /**
  * Generates a private key using PRF with the provided seed and domain.
  * @param seed Optional seed; random bytes are used when absent
  * @param domain PRF domain to separate derivations
  * @returns Derived 32-byte private key
  */
  static generatePrivateKey(seed, domain) {
    return hmac(sha256, seed ?? generateRandomBytes(), stringToBytes(seed && domain ? PRFDomainMap[domain] : ""));
  }
  /**
  * Instantiates the KeyPair object
  * @param privateKey Private key bytes
  * @param publicKey Public key bytes
  */
  constructor(privateKey, publicKey) {
    this.keys = {
      privateKey,
      publicKey
    };
  }
};
var KeyPair = class KeyPair2 extends KeyPairBase {
  get privateKey() {
    return this.keys.privateKey;
  }
  get publicKey() {
    return this.keys.publicKey;
  }
  /**
  * Generates deterministic-k ECDSA signature
  * @param message Message to sign
  */
  async sign(message) {
    return signAsync(stringToBytes(message), this.privateKey);
  }
  /**
  * Derives the compressed secp256k1 public key for the provided private key.
  * @param privateKey Private key bytes
  */
  static derivePublicKey(privateKey) {
    return getPublicKey(privateKey, true);
  }
  /**
  * Creates a standard secp256k1 key pair optionally scoped by domain.
  * @param seed Optional seed to deterministically derive the key pair
  * @param domain Domain identifier from {@link PRFDomain}
  */
  static create(seed, domain) {
    const privateKey = this.generatePrivateKey(seed, domain);
    return new KeyPair2(privateKey, this.derivePublicKey(privateKey));
  }
};
var NullifierKeyPair2 = class NullifierKeyPair3 extends KeyPairBase {
  get nk() {
    return this.keys.privateKey;
  }
  get cnk() {
    return this.keys.publicKey;
  }
  static keysName = {
    privateKey: "nk",
    publicKey: "cnk"
  };
  /**
  * Deterministically derives the nullifier commitment from the private key.
  * @param nk Nullifier private key bytes
  */
  static derivePublicKey(nk) {
    return sha256(nk);
  }
  /**
  * Creates a nullifier key pair
  * @param seed Optional seed to deterministically derive the key pair
  */
  static create(seed) {
    const privateKey = this.generatePrivateKey(seed, "Nullifier");
    return new NullifierKeyPair3(privateKey, this.derivePublicKey(privateKey));
  }
};
var deriveStorageKey = (seed) => {
  return hmac(sha256, seed ?? generateRandomBytes(), seed ? stringToBytes(PRFDomainMap.Storage) : stringToBytes(""));
};
var createUserKeyring = (seed) => {
  return {
    /**
    * Used to authorise actions and express ownership over resources for
    * applications that have a notion of ownership and require explicit authorisation of the owner
    * @param seed Optional seed to deterministically derive the key pair
    */
    authorityKeyPair: KeyPair.create(seed, "Authority"),
    /**
    * These keys are used to reflect the right to nullify
    * @param seed Optional seed to deterministically derive the key pair
    */
    nullifierKeyPair: NullifierKeyPair2.create(seed),
    /**
    * This static key pair is used to produce resource encryption keys
    * @param seed Optional seed to deterministically derive the key pair
    */
    encryptionKeyPair: KeyPair.create(seed, "Encryption"),
    /**
    * This static key pair is used to produce discovery encryption keys
    * @param seed Optional seed to deterministically derive the key pair
    */
    discoveryKeyPair: KeyPair.create(seed, "Discovery"),
    storageKey: deriveStorageKey(seed)
  };
};
var extractUserPublicKeys = (keyring) => {
  return {
    authorityPublicKey: keyring.authorityKeyPair.publicKey,
    discoveryPublicKey: keyring.discoveryKeyPair.publicKey,
    encryptionPublicKey: keyring.encryptionKeyPair.publicKey,
    nullifierKeyCommitment: keyring.nullifierKeyPair.cnk
  };
};
var LEGACY_TRANSFER_LOGIC_REF = "0xbc12323668c37c3d381ca798f11116f35fb1639d12239b29da7810df3985e7ad";
var LEGACY_TRANSFER_LOGIC_REF_BASE64 = toBase64(fromHex(LEGACY_TRANSFER_LOGIC_REF));
var DIGEST_BYTES_LENGTH = 32;
var DIGEST_HEX_LENGTH = DIGEST_BYTES_LENGTH * 2;

// src/payaddress.js
var $ = (id) => document.getElementById(id);
var sdkReady = null;
function ensureSdk() {
  if (!sdkReady) sdkReady = initArmBindings();
  return sdkReady;
}
function setStatus(msg, ok) {
  const el = $("paStatus");
  el.textContent = msg;
  el.className = ok === true ? "hid" : ok === false ? "vis" : "muted";
}
function hexPrefix(bytes, n = 6) {
  return Array.from(bytes.slice(0, n), (b) => b.toString(16).padStart(2, "0")).join("") + "\u2026";
}
function describeDecoded(keys) {
  const rows = [
    ["Authority public key", keys.authorityPublicKey, "Public identity of who may authorize spending. It is safe to share; the matching secret key is what must stay private."],
    ["Discovery public key", keys.discoveryPublicKey, "Helps the owner's app find incoming shielded resources. It does not reveal amounts to outsiders."],
    ["Encryption public key", keys.encryptionPublicKey, "Senders lock (encrypt) the new resource to this public key; only the owner's secret key can open it."],
    ["Nullifier key commitment", keys.nullifierKeyCommitment, "A fingerprint used to stop double-spending without naming the owner. It is not the secret nullifier key itself."]
  ];
  return rows.map(([label, bytes, why]) => `<li><b>${label}</b> (${bytes.length} bytes, starts ${hexPrefix(bytes)})<br><span class="muted">${why}</span></li>`).join("");
}
async function onGenerate() {
  setStatus("Initializing AnomaPay SDK (WASM)\u2026");
  try {
    await ensureSdk();
    const keyring = createUserKeyring();
    const payAddress = encodePayAddress(extractUserPublicKeys(keyring));
    $("paInput").value = payAddress;
    $("paResult").innerHTML = `<p class="hid">\u2705 DEMO Pay Address generated locally with the official SDK (${payAddress.length} characters).</p><p class="muted">This is a throwaway demo identity created in your browser just now. Its secret keys were discarded and are not backed up \u2014 do not send real funds to it. In the real AnomaPay app, the owner keeps the keyring safely and shares only this public address.</p>`;
    setStatus("Step 1 done. Next: tap 2 \xB7 Validate, then 3 \xB7 Decode + round-trip.", true);
  } catch (err2) {
    setStatus("SDK failed to initialize: " + err2.message, false);
  }
}
function readInput() {
  return $("paInput").value.trim();
}
async function onValidate() {
  const value = readInput();
  if (!value) {
    $("paResult").innerHTML = `<p class="vis">\u26A0 Input is empty. Generate a DEMO address first, or paste a Pay Address.</p>`;
    setStatus("Empty input rejected.", false);
    return;
  }
  try {
    await ensureSdk();
    const valid = isValidPayAddress(value);
    $("paResult").innerHTML = valid ? `<p class="hid">\u2705 Valid Pay Address according to the official SDK (structure + CRC32 checksum OK).</p>
         <p class="muted">Valid only means well-formed. It does not prove who owns it, that it has funds, or that sending to it is safe.</p>` : `<p class="vis">\u274C Not a valid Pay Address according to the official SDK.</p>
         <p class="muted">It may be truncated, corrupted, or not a Pay Address at all. A single changed character breaks the checksum.</p>`;
    setStatus(valid ? "Step 2 done: valid. Next: tap 3 \xB7 Decode + round-trip." : "Step 2: invalid address.", valid);
  } catch (err2) {
    setStatus("Validation error: " + err2.message, false);
  }
}
async function onDecode() {
  const value = readInput();
  if (!value) {
    $("paResult").innerHTML = `<p class="vis">\u26A0 Input is empty. Nothing to decode.</p>`;
    setStatus("Empty input rejected.", false);
    return;
  }
  try {
    await ensureSdk();
    if (!isValidPayAddress(value)) {
      $("paResult").innerHTML = `<p class="vis">\u274C Cannot decode: the SDK says this is not a valid Pay Address.</p>`;
      setStatus("Decode refused for invalid input.", false);
      return;
    }
    const keys = decodePayAddress(value);
    const roundTrip = encodePayAddress(keys) === value;
    $("paResult").innerHTML = `<p class="hid">\u{1F50D} Decoded with the official SDK. A Pay Address is just four public components plus a checksum:</p><ul>${describeDecoded(keys)}</ul><p class="muted">Re-encoding the decoded keys ${roundTrip ? "reproduces the exact same address \u2705" : "did NOT reproduce the address \u26A0"}. What anyone can read from a Pay Address: these public keys. What stays private: the secret keys, the owner's balance, and the amount/parties of shielded transfers. Sharing a Pay Address is meant to be safe \u2014 losing the secret keyring is not.</p>`;
    setStatus(roundTrip ? "Steps 3-4 done: decoded and round-trip matches exactly." : "Decode done, round-trip mismatch.", roundTrip);
  } catch (err2) {
    setStatus("Decode error: " + err2.message, false);
  }
}
$("paGenerate").onclick = onGenerate;
$("paValidate").onclick = onValidate;
$("paDecode").onclick = onDecode;
setStatus("SDK loads on first use. Nothing is sent to any server; the WASM file is served with this page.");
/*! Bundled license information:

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

crc-32/crc32.js:
  (*! crc32.js (C) 2014-present SheetJS -- http://sheetjs.com *)

@scure/base/lib/esm/index.js:
  (*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/secp256k1/index.js:
  (*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) *)
*/
