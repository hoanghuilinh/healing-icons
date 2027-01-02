import { spec, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { luoi, nhan } from "./border-bottom.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Đu quay: không có vạch giữ, mười sáu chấm ngoài uốn từ ô vuông thành vòng tròn, quay một phần tư vòng rồi vuông lại; bốn chấm trong quay ngược =====
const C = luoi(), NGOAI = C.filter(({ c, r }) => c % 4 === 0 || r % 4 === 0), TRONG = C.filter((o) => !NGOAI.includes(o) && !(o.c === 2 && o.r === 2)), s = (n) => +n.toFixed(2), RAD = Math.PI / 180;
/** Góc trên vòng tròn của một chấm viền: chia đều 16 phần. */
const goc = ({ x, y }) => Math.round(Math.atan2(y - 12, x - 12) / RAD / 22.5) * 22.5;
const cham = (p, { x, y }, c) => mang(p, `M${s(x - 1)} ${s(y)}a1 1 0 1 1 2 0a1 1 0 1 1-2 0Z`, c);
/** Mười sáu chấm viền màu a, năm chấm trong màu b (hình gốc Outline, Fill: chấm trong là màu 2). */
const hat = (a, b) => NGOAI.map((o) => cham(o.n, o, a)).join("") + TRONG.map((o) => cham(o.n, o, b)).join("") + cham("giua", { x: 12, y: 12 }, b);
/** tron: mốc vuông thành tròn (1 là tròn hẳn); R: bán kính vòng; ngoai, trong_: mốc góc quay vành ngoài (xong ở 90), bốn chấm trong; toa: mốc bốn chấm trong văng ra; giua: cỡ chấm giữa. */
export const duQuay = (dur, { tron, R, ngoai, trong_, toa, giua }) => {
  const M = doc("tx", tron, dur), P = dangNe(dur, "n", giuNac(dur, (t) => [M(t)], [0.12]), [0.01], { up: "vanh", tranh: [ngoai] });
  const nen = ([m]) => { if (!m) return "M20.6667 3.3333H3.3333V20.6667H20.6667Z"; const h = 8.6667 + (R + 0.3333 - 8.6667) * m, q = Math.min(1, Math.max(0, m)) * h, a = s(h - q), A = `a${s(q)} ${s(q)} 0 0 1 `; return `M${s(12 - a)} ${s(12 - h)}h${s(2 * a)}${A}${s(q)} ${s(q)}v${s(2 * a)}${A}${s(-q)} ${s(q)}h${s(-2 * a)}${A}${s(-q)} ${s(-q)}v${s(-2 * a)}${A}${s(q)} ${s(-q)}Z`; };
  return {
    spec: spec(dur, {
      vanh: { o: "12 12", r: ngoai, deu: 90 }, ruot: { o: "12 12", r: trong_, deu: 90 }, giua: { o: "12 12", s: giua }, ...P.bp,
      ...Object.fromEntries(NGOAI.map((o) => { const g = goc(o) * RAD, dx = 12 + R * Math.cos(g) - o.x, dy = 12 + R * Math.sin(g) - o.y; return [o.n, { o: `${o.x} ${o.y}`, up: "vanh", tx: nhan(tron, dx), ...(Math.abs(dy) > 0.01 ? { ty: nhan(tron, dy) } : {}) }]; })),
      ...Object.fromEntries(TRONG.map((o) => [o.n, { o: `${o.x} ${o.y}`, up: "ruot", ...(o.c === 2 ? { ty: nhan(toa, Math.sign(o.r - 2)) } : { tx: nhan(toa, Math.sign(o.c - 2)) }) }])),
    }, { tron: true }),
    ve: { outline: hat(1, 2), "outline-duo": mo(0.3, lopDang(P, nen, "mang", 2)) + hat(1, 1), fill: hat(1, 2), "fill-duo": mo(0.4, hat(2, 2)) },
  };
};
export default {
  y: "Đu quay: không có vạch nào giữ lại, mười sáu chấm viền vặn ngược một chút rồi rủ nhau uốn ô vuông thành vòng tròn, quay vù một phần tư vòng, bốn chấm trong quay ngược chiều quanh chấm giữa, rồi vòng tròn bung góc sập lại thành ô vuông ngay ngắn",
  ...duQuay(940, { R: 9.9, tron: "120L 0, 300S 1, 440L 1, 640G -.1, 780S 0", ngoai: "125S -9, 150L -9, 560S 96, 700S 88.5, 820S 90", trong_: "140S 10, 170L 10, 580S -97, 720S -88.5, 840S -90", toa: "150L 0, 330S .7, 440L .7, 660S -.35, 800S 0", giua: "150L 1, 330S 1.15, 440L 1.15, 640S .95, 790S 1" }),
};
