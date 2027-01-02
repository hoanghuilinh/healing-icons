import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./rect-layout-grid-3.mjs";
// ===== Dùng chung cho scale-from-bottom-right, -top-right: ô góc và khung luôn là chữ nhật, nới bằng transform =====
// Viền cắt thành bốn góc chỉ dời và bốn cạnh co giãn giữa N và đầu góc xa, ruột là hai chữ nhật co giãn, nên nét và góc bo không méo.
// Toạ độ [u, v] tính từ góc neo vào trong: [0, 0] góc neo, ô nghỉ tới 7,3333, khung tới 16,6667 (đường giữa nét).
const O = 7.3333, KH = 16.6667, N = 2.6667, DUOI = 0.8, THUT = 0.35, SAU = 0.4, so = (x) => +x.toFixed(4);
/** Cạnh ô nới tới n thì khung bị đẩy ra bấy nhiêu (khe giữa hai nét giữ 1,2, để ở 16 px còn thấy). */
export const DAY = 6.1;
const doi = (moc, f) => moc.split(",").map((x) => { const [g, v] = x.trim().split(/\s+/); return `${g} ${so(f(+v))}`; }).join(", ");
/** Mốc khung: từ lúc ô chạm tới lúc ô ra hết cỡ thì khung đi theo ô (sáu mốc thẳng), sau đó theo `ve`. */
const biDay = (dur, o, ve) => {
  const f = doc("tx", o, dur), dinh = o.split(",").map((x) => x.trim().split(/\s+/)).sort((a, b) => b[1] - a[1])[0], b = parseFloat(dinh[0]);
  let a = b; while (f(a) > DAY) a -= 0.5;
  return [0, 1, 2, 3, 4, 5, 6].map((i) => { const t = a + ((b - a) * i) / 6; return `${so(t)}L ${so(Math.max(0, f(t) - DAY))}`; }).join(", ") + ", " + ve;
};
/** rong, cao: mốc ô nới theo ngang, theo dọc; kNgang, kDoc: mốc hai cạnh xa của khung từ sau lúc bị đẩy. neo: "duoi phai", "tren phai"... */
export const keoGoc = (dur, neo, { rong, cao = rong, kNgang, kDoc = kNgang }) => {
  const [x0, cx] = neo.includes("phai") ? [20.3333, -1] : [3.6667, 1], [y0, cy] = neo.includes("duoi") ? [20.3333, -1] : [3.6667, 1], g = (x) => gon(x), p = (u, v) => `${g(x0 + cx * u)} ${g(y0 + cy * v)}`;
  const X = O - 1.3333, XK = KH - N;
  // w, h: mốc nới ngang, dọc. Miếng [a, b] đến [c, d] giãn theo mép gần góc neo.
  const gian = (w, h) => (a, b, c, d) => ({ o: `${so(x0 + cx * a)} ${so(y0 + cy * b)}`, ...(c ? { sx: doi(w, (v) => 1 + v / (c - a)) } : {}), ...(d ? { sy: doi(h, (v) => 1 + v / (d - b)) } : {}) });
  const bpO = (w, h) => { const f = gian(w, h), tx = doi(w, (v) => cx * v), ty = doi(h, (v) => cy * v); return { ox: { o: "12 12", tx, ty }, ob: { ...f(-SAU, 0, X), ty }, od: { ...f(0, -SAU, 0, X), tx }, oe: { ...f(-1, 0, X), ty }, of: { ...f(0, -1, 0, X), tx }, oa: f(N, 0, O + SAU), oc: f(0, N, 0, O + SAU), or: f(0.7, -SAU, O, O + SAU), os: f(-SAU, 0.7, O + SAU, O) }; };
  const bpK = (w, h) => { const f = gian(w, h), tx = doi(w, (v) => cx * v), ty = doi(h, (v) => cy * v), o = "12 12"; return { ku: { o, tx }, kv: { o, ty }, kx: { o, tx, ty }, ka: f(N, 0, XK), kb: { ...f(N, 0, XK), ty }, kc: f(0, N, 0, XK), kd: { ...f(0, N, 0, XK), tx }, kr: f(0.7, -SAU, KH - 0.7, KH + SAU), ks: f(-SAU, 0.7, KH + SAU, KH - 0.7) }; };
  const hop = (a, b, c, d) => `M${p(a, b)}H${g(x0 + cx * c)}V${g(y0 + cy * d)}H${g(x0 + cx * a)}Z`;
  // Miếng góc ở đỉnh [a, b], nối với cạnh ở u = c và v = d, bán kính r (0 là góc vuông), nét dày `day`. Qua chỗ nối thì thò thêm một lưỡi thụt vào so với mép, nên không hở mà mép cũng không bị tô hai lần.
  const goc = (a, b, c, d, r, day) => {
    const su = Math.sign(c - a), sv = Math.sign(d - b), q = su * sv * cx * cy > 0 ? 1 : 0, R = (k) => `A${g(k)} ${g(k)} 0 0`, H = (u) => `H${g(x0 + cx * u)}`, V = (v) => `V${g(y0 + cy * v)}`, i = THUT, c1 = c + su * 0.04, d1 = d + sv * 0.04, c2 = c + su * DUOI, d2 = d + sv * DUOI;
    const ngoai = `M${p(a, d1)}${r ? `${V(b + sv * r)}${R(r)} ${q} ${p(a + su * r, b)}` : V(b)}${H(c1)}${V(b + sv * i)}${H(c2)}`, cuoi = `${H(a + su * i)}${V(d1)}Z`;
    return `${ngoai}${V(b + sv * (day - i))}${H(c1)}${V(b + sv * day)}${r > day ? `${H(a + su * r)}${R(r - day)} ${1 - q} ${p(a + su * day, b + sv * r)}` : H(a + su * day)}${V(d1)}${H(a + su * (day - i))}${V(d2)}${cuoi}`;
  };
  const ve = (c, k) => { const m = c === 2 ? "var(--hi-c2,currentColor)" : "currentColor"; return `<g data-lop="" style="fill:${m};stroke:none">${k.map(([t, d]) => `<path ${c === 2 ? 'data-color="color-2" ' : ""}data-part="${t}" d="${d}"/>`).join("")}</g>`; };
  // Góc xa của ô, và hai cạnh của nó chạy từ `tu` (dưới khung, hay sát mép ngoài ở Fill Duo).
  const gocO = ["ox", goc(O + 1, O + 1, X, X, 2.3333, 2)], vach = (c) => ve(c, [gocO, ["ob", hop(-SAU, O - 1, X, O + 1)], ["od", hop(O - 1, -SAU, O + 1, X)]]);
  const gocK = (x, y) => goc(x, y, x < 0 ? N : XK, y < 0 ? N : XK, 3.6667, 2), E = KH + 1;
  const vien = (c) => ve(c, [["k0", gocK(-1, -1)], ["ku", gocK(E, -1)], ["kv", gocK(-1, E)], ["kx", gocK(E, E)], ["ka", hop(N, -1, XK, 1)], ["kb", hop(N, KH - 1, XK, E)], ["kc", hop(-1, N, 1, XK)], ["kd", hop(KH - 1, N, E, XK)]]);
  // Ruột là hai chữ nhật bắt chéo, mép nằm sâu dưới nét bao quanh nên hình đặc không hở ở chỗ nối, góc bo cũng không lòi.
  const ruot = (T, c, xa = T === "o" ? O : KH - 0.7, dai = (T === "o" ? O : KH) + SAU) => ve(c, [[T + "r", hop(0.7, -SAU, xa, dai)], [T + "s", hop(-SAU, 0.7, dai, xa)]]);
  return {
    spec: spec(dur, { ...bpO(rong, cao), ...bpK(biDay(dur, rong, kNgang), biDay(dur, cao, kDoc)) }, { tron: true }),
    ve: {
      outline: vach(2) + vien(1), "outline-duo": mo(0.3, ruot("o", 2)) + vach(1) + vien(1), fill: vach(2) + ruot("o", 2) + vien(1),
      "fill-duo": mo(0.4, vien(2) + ruot("k", 2)) + ve(1, [["o0", gocK(-1, -1)], gocO, ["oa", hop(N, -1, O + SAU, 1)], ["oc", hop(-1, N, 1, O + SAU)], ["oe", hop(-1, O - 1, X, O + 1)], ["of", hop(O - 1, -1, O + 1, X)]]) + ruot("o", 1),
    },
  };
};
export default {
  y: "Kéo góc cửa sổ: ô ở góc dưới phải co lại một chút, rồi góc đỉnh bị kéo chéo lên trái từng nấc, nấc một, nấc hai, khựng lại, nấc ba mạnh nhất húc hai cạnh xa của khung nới ra theo, rồi tuột tay, ô bật về góc, khung sập theo sau",
  ...keoGoc(940, "duoi phai", {
    rong: "115S -1.3, 135L -1.3, 225G 2.3, 295L 2.3, 375G 4.9, 445L 4.9, 560G 8.4, 645L 8.4, 775S -.7, 880S 0",
    kNgang: "665L 2.3, 800S -.4, 890S 0",
  }),
};
