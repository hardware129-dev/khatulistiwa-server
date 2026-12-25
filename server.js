// Server Khatulistiwa City: menghubungkan pemain dan menyampaikan info versi.
// Tanpa paket tambahan. Jalankan: node server.js
"use strict";
const zlib = require("zlib"), http = require("http"), crypto = require("crypto"), fs = require("fs"), path = require("path");
const PORT = process.env.PORT || 8080, MAKS_TOTAL = +process.env.MAKS_PEMAIN || 200, MAKS_RUANG = 16, MAKS_PAKET = 2048, LAJU = 30;
const TOPIK = /^ptkol\/v1\/([A-Z0-9]{5})\/([a-z0-9]{8})$/, LANGGAN = /^ptkol\/v1\/([A-Z0-9]{5})\/\+$/;
const semua = new Set(), ruang = new Map(), mulai = Date.now();

// isi.json: baris pertama keterangan, sisanya isi game yang sudah ditandatangani
let isi = null; try { const b = fs.readFileSync(path.join(__dirname, "isi.json")), n = b.indexOf(10); isi = { k: JSON.parse(b.subarray(0, n).toString()), gz: zlib.gzipSync(b), b }; console.log("Isi game versi " + isi.k.versi + " siap dibagikan"); } catch (e) { console.log("isi.json tidak ada, update otomatis dimatikan"); }
const info = () => { let d = {}; try { d = JSON.parse(fs.readFileSync(path.join(__dirname, "info.json"), "utf8")); } catch (e) {} return { versi: isi ? isi.k.versi : Number(d.versi) || 0, isi: isi ? { versi: isi.k.versi, kulit: isi.k.kulit, ukuran: isi.gz.length } : null, unduh: String(d.unduh || ""), kabar: String(d.kabar || ""), pemain: semua.size, ruangan: ruang.size }; };
const bingkai = (p, op = 2) => { const n = p.length, h = n < 126 ? Buffer.from([0x80 | op, n]) : Buffer.from([0x80 | op, 126, n >> 8, n & 255]); return Buffer.concat([h, p]); };
const kirim = (c, p) => { if (!c.s.destroyed && c.s.writableLength < 262144) c.s.write(bingkai(p)); };
const sebar = (dari, kode, paket) => { for (const o of ruang.get(kode) || []) if (o !== dari) kirim(o, paket); };
const keluar = (c) => { if (!semua.delete(c)) return; const r = ruang.get(c.kode); if (r) { r.delete(c); if (!r.size) ruang.delete(c.kode); else if (c.id) { const t = Buffer.from(`ptkol/v1/${c.kode}/${c.id}`); sebar(c, c.kode, Buffer.concat([Buffer.from([0x30, 2 + t.length, 0, t.length]), t])); } } c.s.destroy(); };

function paket(c, h, p, mentah) {
  const jenis = h >> 4;
  if (jenis === 1) { if (c.siap) return keluar(c); c.siap = 1; kirim(c, Buffer.from([0x20, 2, 0, 0])); }
  else if (!c.siap) keluar(c);
  else if (jenis === 8) { if (p.length < 5) return keluar(c); const n = p.readUInt16BE(2), m = LANGGAN.exec(p.subarray(4, 4 + n).toString()); if (!m || c.kode) return keluar(c); const r = ruang.get(m[1]) || new Set(); if (r.size >= MAKS_RUANG) { kirim(c, Buffer.from([0x90, 3, p[0], p[1], 0x80])); return keluar(c); } c.kode = m[1]; r.add(c); ruang.set(c.kode, r); kirim(c, Buffer.from([0x90, 3, p[0], p[1], 0])); }
  else if (jenis === 3) { if (h & 6 || p.length < 2) return keluar(c); const n = p.readUInt16BE(0), m = TOPIK.exec(p.subarray(2, 2 + n).toString()); if (!m || m[1] !== c.kode || c.id && c.id !== m[2]) return keluar(c); if (!c.id) { for (const o of ruang.get(c.kode)) if (o !== c && o.id === m[2]) return keluar(c); c.id = m[2]; } const t = Date.now(); if (t - c.t0 > 1000) { c.t0 = t; c.n = 0; } if (++c.n > LAJU) return; sebar(c, c.kode, mentah); }
  else if (jenis === 12) kirim(c, Buffer.from([0xd0, 0]));
  else if (jenis === 14) keluar(c);
  else keluar(c);
}
function terima(c, d) {
  c.akhir = Date.now(); c.b = c.b.length ? Buffer.concat([c.b, d]) : d;
  while (c.b.length >= 2 && semua.has(c)) {
    const b = c.b, op = b[0] & 15; let n = b[1] & 127, o = 2; if (!(b[1] & 128) || n === 127) return keluar(c);
    if (n === 126) { if (b.length < 4) return; n = b.readUInt16BE(2); o = 4; } if (n > MAKS_PAKET * 2) return keluar(c); if (b.length < o + 4 + n) return;
    const k = b.subarray(o, o + 4), p = Buffer.from(b.subarray(o + 4, o + 4 + n)); for (let i = 0; i < n; i++) p[i] ^= k[i & 3]; c.b = b.subarray(o + 4 + n);
    if (op === 8) return keluar(c); if (op === 9) { c.s.write(bingkai(p, 10)); continue; } if (op === 10) continue;
    c.m = Buffer.concat([c.m, p]); if (c.m.length > MAKS_PAKET * 3) return keluar(c);
    while (c.m.length >= 2 && semua.has(c)) { let l = 0, f = 1, i = 1, x; do { if (i >= c.m.length) return; if (i > 4) return keluar(c); x = c.m[i++]; l += (x & 127) * f; f *= 128; } while (x & 128); if (l > MAKS_PAKET) return keluar(c); if (c.m.length < i + l) break; const mentah = Buffer.from(c.m.subarray(0, i + l)), isi = Buffer.from(c.m.subarray(i, i + l)); c.m = c.m.subarray(i + l); paket(c, mentah[0], isi, mentah); }
  }
}
const srv = http.createServer((q, r) => {
  const u = q.url.split("?")[0], H = { "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store" };
  if (q.method !== "GET" && q.method !== "HEAD") { r.writeHead(405, H); return r.end(); }
  if (u === "/info.json") { r.writeHead(200, { ...H, "Content-Type": "application/json; charset=utf-8" }); return r.end(JSON.stringify(info())); }
  if (u === "/isi.json" && isi) { const z = /gzip/.test(q.headers["accept-encoding"] || ""), b = z ? isi.gz : isi.b; r.writeHead(200, { ...H, "Content-Type": "application/octet-stream", "Content-Length": b.length, ...(z ? { "Content-Encoding": "gzip" } : {}) }); return r.end(q.method === "HEAD" ? undefined : b); }
  if (u === "/") { const d = info(); r.writeHead(200, { ...H, "Content-Type": "text/html; charset=utf-8" }); return r.end(`<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Server Khatulistiwa City</title><body style="font:18px sans-serif;background:#0b2a25;color:#fff6dd;padding:24px"><h1 style="color:#f6c731">Khatulistiwa City</h1><p>Server menyala.</p><p>Pemain online: ${d.pemain}<br>Ruangan: ${d.ruangan}<br>Isi game: ${d.isi ? "versi " + d.isi.versi : "belum ada"}<br>Menyala sejak ${Math.floor((Date.now() - mulai) / 60000)} menit lalu</p>`); }
  r.writeHead(404, H); r.end("Tidak ada");
});
srv.on("upgrade", (q, s) => {
  const k = q.headers["sec-websocket-key"]; if (q.url.split("?")[0] !== "/mqtt" || !k || semua.size >= MAKS_TOTAL) { s.end("HTTP/1.1 503 Service Unavailable\r\nConnection: close\r\n\r\n"); return; }
  s.setNoDelay(true); s.write("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: " + crypto.createHash("sha1").update(k + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64") + "\r\nSec-WebSocket-Protocol: mqtt\r\n\r\n");
  const c = { s, b: Buffer.alloc(0), m: Buffer.alloc(0), siap: 0, kode: "", id: "", t0: 0, n: 0, akhir: Date.now() }; semua.add(c); s.on("data", d => { try { terima(c, d); } catch (e) { keluar(c); } }); s.on("close", () => keluar(c)); s.on("error", () => keluar(c));
});
setInterval(() => { const t = Date.now(); for (const c of semua) { if (t - c.akhir > 70000) keluar(c); else if (!c.s.destroyed) c.s.write(bingkai(Buffer.alloc(0), 9)); } }, 25000);
srv.listen(PORT, () => console.log("Server Khatulistiwa City menyala di port " + PORT));
