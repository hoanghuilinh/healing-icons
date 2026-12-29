// Đọc motion/vat/*.txt: mỗi icon một ý, viết gọn. Cú pháp ở .claude/skills/icon-motion/cu-phap.md.
import type { PartSpec, Track } from "../../src/lib/motion-core.ts";

export const CURVES: Record<string, string | null> = {
  O: "0.23,1,0.32,1", G: "0.45,0,0.2,1", F: "0.55,0,1,0.45", P: "0.34,1.56,0.64,1", L: null, S: "0.37,0,0.63,1",
};
export type RawPart = { origin: string; up?: string; tracks: [string, Track][]; step: number };
export type Raw = { name: string; dur: number; spin?: boolean; idea: string; map: Record<string, number[]>; each: Set<string>; over: Record<string, Record<string, number[]>>; parts: Record<string, RawPart>; file: string; line: number };

const REST = (k: string) => (/^s/.test(k) || k === "op" ? 1 : 0);
/** Track viết theo phần trăm thời lượng: [%, giá trị, easing của đoạn tới mốc sau]. */
function track(key: string, toks: string[], err: (m: string) => never): Track {
  const rest = REST(key);
  const pts: { t: number; v: number; c: string }[] = [{ t: 0, v: rest, c: "O" }];
  for (const s of toks) {
    const m = /^(-?\d*\.?\d+)@(\d*\.?\d+)([OGFPLS])?$/.exec(s);
    if (!m) err(`mốc "${s}" sai, cần <giá trị>@<phần trăm>[OGFPLS]`);
    const t = +m![2];
    if (t === 0) { pts[0].v = +m![1]; continue; }
    if (t <= pts.at(-1)!.t || t > 100) err(`mốc "${s}" phải tăng dần, tối đa 100`);
    pts.push({ t, v: +m![1], c: m![3] ?? "O" });
  }
  const last = pts.at(-1)!;
  if (last.t < 100) pts.push({ t: 100, v: key.startsWith("r") && Math.abs(last.v) >= 45 ? last.v : rest, c: "G" });
  return pts.map((p, i) => [p.t, p.v, i < pts.length - 1 ? CURVES[pts[i + 1].c] : null]);
}
const t = (key: string, s: string, err: (m: string) => never): [string, Track] => [key, track(key, s.split(" "), err)];
const f = (n: number) => +n.toFixed(3);

/** Động tác viết tắt: trả về các track. */
function macro(name: string, a: number[], err: (m: string) => never): [string, Track][] | null {
  const T = (k: string, s: string) => t(k, s, err);
  switch (name) {
    // hit T A: bị chạm ở T%, nén theo chiều dọc còn A
    case "hit": { const [at, k = 0.9] = a, w = 1 + (1 - k) * 0.4; return [T("sy", `1@${at} ${k}@${at + 6}O 1@${Math.min(99, at + 26)}G`), T("sx", `1@${at} ${f(w)}@${at + 6}O 1@${Math.min(99, at + 26)}G`)]; }
    // hitx: như hit nhưng nén theo chiều ngang
    case "hitx": { const [at, k = 0.9] = a, w = 1 + (1 - k) * 0.4; return [T("sx", `1@${at} ${k}@${at + 6}O 1@${Math.min(99, at + 26)}G`), T("sy", `1@${at} ${f(w)}@${at + 6}O 1@${Math.min(99, at + 26)}G`)]; }
    // swing A: đu đưa tắt dần quanh gốc
    case "swing": { const [A] = a; return [T("r", `${f(-A * 0.5)}@14G ${A}@34S ${f(-A * 0.62)}@53S ${f(A * 0.34)}@70S ${f(-A * 0.14)}@86S`)]; }
    // shake A: lắc ngang nhanh
    case "shake": { const [A, at = 0] = a, w = 100 - at, p = (x: number) => f(at + (w * x) / 100); return [T("tx", `${at ? `0@${at} ` : ""}${-A}@${p(12)}S ${A}@${p(28)}S ${f(-A * 0.7)}@${p(44)}S ${f(A * 0.45)}@${p(60)}S ${f(-A * 0.2)}@${p(78)}S`)]; }
    // draw A B: nét tự xoá tới A% rồi vẽ lại xong ở B%. undraw: vẽ ngược chiều
    case "draw": { const [x, y] = a; return [["d", [[0, 0, CURVES.F], [x, -1, null], [x + 0.1, 1, CURVES.O], [y, 0, null], ...(y < 100 ? [[100, 0, null] as Track[number]] : [])]]]; }
    case "undraw": { const [x, y] = a; return [["d", [[0, 0, CURVES.F], [x, 1, null], [x + 0.1, -1, CURVES.O], [y, 0, null], ...(y < 100 ? [[100, 0, null] as Track[number]] : [])]]]; }
    // turn D A B: lấy đà ngược tới A%, xoay D độ tới B% (lố nhẹ rồi dừng ở D)
    case "turn": { const [D, x, y] = a; const w = Math.min(14, Math.abs(D) * 0.12) * Math.sign(D), v = Math.min(8, Math.abs(D) * 0.06) * Math.sign(D); return [T("r", `${f(-w)}@${x}G ${f(D + v)}@${y}G ${D}@${Math.min(100, y + 18)}S`)]; }
    // pop A B: thu mất ở A%, bật ra ở B% (lố nhẹ)
    case "pop": { const [x, y] = a; return [T("s", `0@${x}F 1.14@${y}O 1@${Math.min(100, y + 20)}S`)]; }
    // dash X Y T: lùi lấy đà rồi lao tới (X, Y) ở T%, dừng gấp, về chỗ
    case "dash": { const [X, Y, at = 45] = a; const g = (V: number) => `${f(-V * 0.35)}@${f(at * 0.45)}G ${V}@${at}F ${f(V * 0.8)}@${at + 12}O 0@${Math.min(100, at + 40)}G`; return [...(X ? [T("tx", g(X))] : []), ...(Y ? [T("ty", g(Y))] : [])]; }
    // hop H A B: nhún tới A%, nhảy cao H, đáp ở B%, lún rồi đứng
    case "hop": { const [H, x = 18, y = 62] = a; const m = f((x + y) / 2); return [T("ty", `0@${x} ${-H}@${m}O 0@${y}F`), T("sy", `0.86@${x}G 1.05@${f(x + 8)}O 1@${m}G 1@${y} 0.88@${y + 7}O 1@${Math.min(100, y + 28)}G`), T("sx", `1.06@${x}G 0.97@${f(x + 8)}O 1@${m}G 1@${y} 1.05@${y + 7}O 1@${Math.min(100, y + 28)}G`)]; }
    // beat K: hai nhịp đập (tim, loa, nút)
    case "beat": { const [K = 1.13] = a; return [T("s", `0.92@12G ${K}@28O 0.97@44S ${f(1 + (K - 1) * 0.55)}@58O 0.99@76S`)]; }
    // nod D: gật xuống rồi ngẩng
    case "nod": { const [D = 8] = a; return [T("r", `${f(-D * 0.3)}@14G ${D}@34O ${f(D * 0.85)}@46S ${f(-D * 0.35)}@68G`)]; }
    // blink T: nhắm rồi mở (mắt, đèn)
    case "blink": { const [at = 35] = a; return [T("sy", `1@${at - 10} 0.1@${at}F 0.1@${at + 5} 1@${at + 17}O`)]; }
    // flip T: lật qua trục đứng như đồng xu, về đúng mặt. flipy: qua trục ngang
    case "flip": case "flipy": { const [x = 15, y = 75] = a, m = (x + y) / 2; return [T(name === "flip" ? "sx" : "sy", `1.06@${x}G -1@${f(m)}S 1.06@${y}S 1@${Math.min(100, y + 14)}S`)]; }
    // fade A B: mờ đi ở A%, hiện lại ở B%
    case "fade": { const [x, y] = a; return [T("op", `0@${x}F 1@${y}O`)]; }
  }
  return null;
}

export function parseVat(text: string, file: string): Raw[] {
  const out: Raw[] = [];
  let cur: Raw | null = null;
  text.split("\n").forEach((ln, i) => {
    const err = (m: string): never => { throw new Error(`${file}:${i + 1} ${cur?.name ?? ""}: ${m}`); };
    if (!ln.trim() || ln.startsWith("#")) return;
    const mapOf = (toks: string[], each?: Set<string>) =>
      Object.fromEntries(toks.map((x) => {
        const m = /^([a-z][a-z0-9]*)(\*?)=([\d,-]+)$/.exec(x);
        if (!m) return err(`bộ phận "${x}" sai, cần tên=0,1`);
        if (m[2]) each?.add(m[1]);
        return [m[1], m[3].split(",").flatMap((r) => { const [p, q = p] = r.split("-").map(Number); return Array.from({ length: q - p + 1 }, (_, k) => p + k); })];
      }));
    if (!/^\s/.test(ln)) {
      const [head, idea] = ln.split("|").map((x) => x.trim());
      const [name, dur, ...m0] = head.split(/\s+/);
      const spin = m0[0] === "spin", m = spin ? m0.slice(1) : m0;
      if (!idea) err("thiếu câu tả sau dấu |");
      if (!(+dur >= 400 && +dur <= 1600)) err("thời lượng phải từ 400 đến 1600");
      const each = new Set<string>();
      cur = { name, dur: +dur, ...(spin ? { spin } : {}), idea, map: mapOf(m, each), each, over: {}, parts: {}, file, line: i + 1 };
      out.push(cur);
      return;
    }
    if (!cur) err("dòng động tác chưa có icon");
    const s = ln.trim();
    if (s[0] === "@") {
      const [st, ...m] = s.slice(1).split(/\s+/);
      if (!["outline-duo", "fill", "fill-duo"].includes(st)) err(`style "${st}" sai`);
      cur!.over[st] = mapOf(m);
      return;
    }
    const m = /^([a-z][a-z0-9]*)\s+(\S+)\s*:\s*(.+)$/.exec(s);
    if (!m) return err("cần <bộ phận> <gốc>: <động tác>; ...");
    const [par, og] = m[2].includes(">") ? m[2].split(">") : [undefined, m[2]];
    if (par && !cur!.map[par] && !Object.values(cur!.over).some((o) => o[par])) err(`bộ phận mang "${par}" chưa khai báo`);
    const part: RawPart = { origin: og || "c", up: par, tracks: [], step: 0 };
    const seen = new Map<string, number>();
    for (const seg of m[3].split(";").map((x) => x.trim()).filter(Boolean)) {
      const [k, ...toks] = seg.split(/\s+/);
      let trs: [string, Track][];
      if (k === "theo") continue; // chỉ đi theo bộ phận mang
      if (k === "step") { part.step = +toks[0]; continue; }
      if (/^(tx|ty|r|s|sx|sy|k|op)$/.test(k)) trs = [[k, track(k, toks, err)]];
      else trs = macro(k, toks.map(Number), err) ?? err(`động tác "${k}" không có`);
      if (toks.some((x) => x === "") ) err("thiếu số");
      for (const [key, tr] of trs) {
        const n = (seen.get(key) ?? 0) + 1;
        seen.set(key, n);
        if (n > 1 && (key === "d" || key === "op")) err(`"${key}" chỉ dùng một lần mỗi bộ phận`);
        part.tracks.push([n > 1 ? `${key}${n}` : key, tr]);
      }
    }
    if (m[1] !== "root" && m[1] !== "all" && !cur!.map[m[1]] && !Object.values(cur!.over).some((o) => o[m[1]])) err(`bộ phận "${m[1]}" chưa khai báo ở dòng đầu`);
    cur!.parts[m[1]] = part;
  });
  return out;
}

/** Đổi phần trăm thành ms, dời theo lượt (step) cho bộ phận chạy lần lượt. */
export function toSpec(p: RawPart, o: string, dur: number, i = 0, n = 1): PartSpec {
  const lead = p.step * i, room = 100 - p.step * (n - 1);
  const spec: PartSpec = p.up ? { o, up: p.up } : { o };
  for (const [k, tr] of p.tracks) {
    const at = (x: number) => Math.round(((lead + (x * room) / 100) / 100) * dur * 10) / 10;
    const pts: Track = tr.map(([x, v, e]) => [at(x), v, e]);
    if (pts[0][0] > 0) pts.unshift([0, pts[0][1], null]);
    if (pts.at(-1)![0] < dur) pts.push([dur, pts.at(-1)![1], null]);
    spec[k] = pts;
  }
  return spec;
}
