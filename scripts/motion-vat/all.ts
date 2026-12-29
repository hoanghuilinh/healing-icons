// npm run motion:vat không kèm tên nhóm: chạy mọi file trong motion/vat song song (4 tiến trình), gộp kết quả, báo icon viết hai lần.
// Có tên nhóm thì chuyển thẳng cho gen.ts.
import { spawn, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../.."), GEN = path.join(import.meta.dirname, "gen.ts"), DIR = path.join(ROOT, "motion/vat");
const args = process.argv.slice(2);
if (args.length) process.exit(spawnSync(process.execPath, ["--experimental-strip-types", GEN, ...args], { stdio: "inherit" }).status ?? 1);
const tmp = mkdtempSync(path.join(tmpdir(), "vat-"));
const files = readdirSync(DIR).filter((f) => f.endsWith(".txt")).sort((a, b) => statSync(path.join(DIR, b)).size - statSync(path.join(DIR, a)).size).map((f) => f.slice(0, -4));
const kf: Record<string, unknown> = {}, maps: Record<string, unknown> = {}, from = new Map<string, string>();
let failed = false;
const queue = [...files];
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let f = queue.shift(); f; f = queue.shift()) {
    const name = f, out = mkdtempSync(path.join(tmp, `${name}-`));
    const log = await new Promise<string>((done) => {
      const p = spawn(process.execPath, ["--experimental-strip-types", "--no-warnings", GEN, name], { env: { ...process.env, VAT_TMP: out } });
      let s = "";
      p.stdout.on("data", (d) => (s += d));
      p.stderr.on("data", (d) => (s += d));
      p.on("close", (c) => { if (c) failed = true; done(s); });
    });
    if (/Lỗi|Nên xem lại|Error/.test(log)) console.log(`== ${name}\n${log.trim()}`);
    const k = JSON.parse(readFileSync(path.join(out, "vat.json"), "utf8")), m = JSON.parse(readFileSync(path.join(out, "vat-map.json"), "utf8"));
    for (const n of Object.keys(k)) {
      if (from.has(n)) { failed = true; console.log(`${n}: viết hai lần (${from.get(n)}, ${name})`); }
      from.set(n, name);
      kf[n] = k[n];
      maps[n] = m[n];
    }
  }
}));
const sorted = (o: Record<string, unknown>) => "{\n" + Object.keys(o).sort().map((k) => `${JSON.stringify(k)}:${JSON.stringify(o[k])}`).join(",\n") + "\n}\n";
const to = process.env.VAT_TMP;
writeFileSync(to ? path.join(to, "vat.json") : path.join(ROOT, "motion/keyframes/vat.json"), sorted(kf));
writeFileSync(to ? path.join(to, "vat-map.json") : path.join(ROOT, "motion/vat-map.json"), sorted(maps));
console.log(`motion:vat: ${Object.keys(kf).length} icon`);
if (failed) process.exitCode = 1;
