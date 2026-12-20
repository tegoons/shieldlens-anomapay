# ShieldLens — See what your payment reveals
ShieldLens membuat privasi onchain mudah dipahami — dan bisa disentuh langsung.
Pembayaran publik adalah kartu pos: pengirim, penerima, jumlah, riwayat terlihat selamanya.
## Pay Address Lab (modul utama, SDK nyata)
Memakai SDK resmi `@anomaorg/anoma-app-sdk` v2.0.1 di browser: Generate Pay Address asli,
Validate, Decode 4 komponen publik (Authority/Discovery/Encryption 33B, Nullifier commitment 32B),
round-trip re-encode identik. Tanpa wallet, signing, transaksi, atau dana. Keyring demo lokal dibuang.
QA Android asli PASS (Generate/Decode/round-trip/layout/disclosure/observer) 20 Des 2026.
## Simulator edukasi (5 modul)
Public vs shielded, pool mint/transfer/burn, payroll leak, exposure score, quiz.
Model lokal dari dokumentasi AnomaPay — bukan settlement nyata, exposure score heuristik.
## Jalanin
Static site: `python3 -m http.server 8000`. Tes: `npm test` (simulator 10/10 + SDK 9/9).
Rebuild bundle: Node >=22, `npm install --ignore-scripts && npm run build`.
## Jujur
Validate terpisah + console HP: NOT VERIFIED. Lab tidak kirim/terima/mint/burn aset;
alamat demo jangan menerima dana. LLM-assisted, didisclose. Solo builder @tegoons.

## License
MIT (c) 2026 Tegoons — see LICENSE. Third-party components keep their own licenses; see NOTICE.
