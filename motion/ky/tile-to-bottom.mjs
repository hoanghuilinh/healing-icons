import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { khung, netDen } from "./file.mjs";
import { noi } from "./follow-obj-up.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { duongHop } from "./square-caret-down.mjs";
// ===== Dùng chung cho tile-to-*: căn phòng, trong có tấm đặc và mũi tên đẩy tấm =====
// Tấm dời, xoay, bẹp bằng transform; mũi tên luôn cách mặt tấm ít nhất `CHAM`; vách phía tấm lùi ra (dáng vẽ sẵn, `dangNe`) vừa đủ để tấm không đè vào vách.
// Dáng phòng q = [b, v, e, g]: vách trước mặt tấm lùi ra b (cả vách), võng thêm v ở giữa; hai mép khe (chỉ bottom, top) vểnh ra ngoài e, toác ngang g.
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), CHAM = 0.72, VACH = 0.62;
/** Lật một đường (M l a Q h Z) qua tâm khung: truc 0 là trái phải, 1 là trên dưới. */
const lat = (d, truc) => d.replace(/([MlaQLhZ])([^MlaQLhZ]*)/g, (_, c, so) => {
  const v = (so.match(/-?(?:\d*\.\d+|\d+)/g) ?? []).map(Number), n = { M: 2, l: 2, a: 7, Q: 4, L: 2, h: 1, Z: 0 }[c];
  return c + v.map((x, i) => { const k = i % n; if (c === "a") return k === 4 ? 1 - x : k === 5 + truc ? s(-x) : s(x); if (c === "h") return s(truc ? x : -x); return k % 2 === truc ? s(c === "l" ? -x : 24 - x) : s(x); }).join(" ").replace(/ -/g, "-");
});
/** Phòng kín, vách trái lùi ra. */
const kin = (no) => ([b, v]) => duongHop(no)([0, 0, 0, v, 1.3333 + b / 2, -0.6667]).replace(/^M(\S+)/, (_, x) => `M${s(+x - b / 2)}`);
/** Phòng hở nóc, đáy lùi ra. kieu: "net" hai mép rời, "nen" nối thẳng hai mép, "khoet" mảng có rãnh cho thân mũi tên, mảng kín (Fill Duo) là `kin2`, nóc trũng theo. */
const ho = (no, kieu) => ([b, v, e, g]) => {
  const y = 4.3333 - no, d = duongHop(no)([0, 0, v, 0, 1.3333, -0.6667 + b / 2]).replace(/^M\S+ [^l]*l\S*?(?: \S+?)?(?=a)/, "").replace(/Z$/, ""), Y = s(y), yl = y - e;
  if (kieu === "net" || kieu === "nen") return `M${s(15.3333 + g)} ${s(yl)}Q${s(17.2 + g * 0.5)} ${Y} 19 ${Y}${d}Q${s(6.8 - g * 0.5)} ${Y} ${s(8.6667 - g)} ${s(yl)}${kieu === "nen" ? `L${s(8.6667 - g)} ${s(yl - 0.3333)}L${s(15.3333 + g)} ${s(yl - 0.3333)}Z` : ""}`;
  const X = (x, k) => s(k > 0 ? 24 - x : x), mep = (k) => [[X(6.6 - g * 0.4, k), Y], [X(9.4 - g, k), s(yl)], [X(10.9 - g, k), s(yl - e * 0.12)], [X(11 - g * 0.9, k), s(y + 1.3333 - e * 0.8)]].map((p) => p.join(" ")), L = mep(-1), R = mep(1);
  return `M${R[3]}Q${R[2]} ${R[1]}Q${R[0]} 19 ${Y}${d}Q${L[0]} ${L[1]}Q${L[2]} ${L[3]}L11 8.6h2Z`;
};
const kin2 = ([b, v, e]) => { const y = duongHop(1)([-0.55 * e, 0, v, 0, 1.3333, -0.6667 + b / 2]); return y.replace(/^M(\S+) ([^la]+)/, (_, x, q) => `M${x} ${s(+q + b / 2)}`); };
const o4 = ([x, y, X, Y], r) => { const a = X - x - 2 * r, b = Y - y - 2 * r; return `M${s(x + r)} ${s(y)}h${s(a)}a${r} ${r} 0 0 1 ${r} ${r}v${s(b)}a${r} ${r} 0 0 1-${r} ${r}h${s(-a)}a${r} ${r} 0 0 1-${r}-${r}v${s(-b)}a${r} ${r} 0 0 1 ${r}-${r}Z`; };
const HO = { net: ho(0, "net"), nen: ho(0, "nen"), khoet: ho(1, "khoet"), dac: kin2 }, KIN = { net: kin(0), nen: kin(0), khoet: kin(1), dac: kin(1) };
const qua = (B, truc) => Object.fromEntries(Object.entries(B).map(([k, f]) => [k, (q) => lat(f(q), truc)]));
// huong: hướng mũi chỉ. tam: tấm ở Outline; tamD: ở Fill Duo; lo: ô trắng ở Fill. TF: mũi tên của Fill (thân dài hơn).
const PHONG = {
  duoi: { h: [0, 1], T: { chop: [12, 10.3333], canh: [[14.6667, 7.6667], [9.3333, 7.6667]], duoi: [12, 4.3333] }, tam: [5.3333, 12.6667, 18.6667, 16.6667], tamD: [5.3333, 13.3333, 18.6667, 17.3333], lo: [3.3333, 12.6667, 20.6667, 18.6667], ve: HO },
  tren: { h: [0, -1], T: { chop: [12, 13.6667], canh: [[9.3333, 16.3333], [14.6667, 16.3333]], duoi: [12, 19.6667] }, tam: [5.3333, 7.3333, 18.6667, 11.3333], tamD: [5.3333, 6.6667, 18.6667, 10.6667], lo: [3.3333, 5.3333, 20.6667, 11.3333], ve: qua(HO, 1) },
  trai: { h: [-1, 0], T: { chop: [11.6667, 12], canh: [[14.3333, 9.3333], [14.3333, 14.6667]], duoi: [18.3333, 12] }, TF: [19.6667, 12], tam: [5.3333, 7.3333, 9.3333, 16.6667], tamD: [5.3333, 6.6667, 9.3333, 17.3333], lo: [3.3333, 5.3333, 9.3333, 18.6667], ve: KIN },
  phai: { h: [1, 0], T: { chop: [12.3333, 12], canh: [[9.6667, 14.6667], [9.6667, 9.3333]], duoi: [5.6667, 12] }, TF: [4.3333, 12], tam: [14.6667, 7.3333, 18.6667, 16.6667], tamD: [14.6667, 6.6667, 18.6667, 17.3333], lo: [14.6667, 5.3333, 20.6667, 18.6667], ve: qua(KIN, 0) },
};
/** huong: duoi, tren, trai, phai. tam: { o, di (dọc hướng chỉ), r, sx, sy }; ngaLo: ô trắng của Fill ngả mấy phần góc của tấm; phong: mốc của { vach (lùi thêm, tính sau khi tấm đã ép), vong, venh, toac }; ten: mốc mui, duoi, cup; h: { o, tx, ty, r } cả hình; nac: nấc dáng phòng. */
export const xo = (dur, huong, { tam, phong = {}, ten, h, ngaLo = 1, nac = [0.35, 0.3, 0.3, 0.3] }) => {
  const C = PHONG[huong], { T, h: [hx, hy] } = C, D = (k, m, n = 0) => (m ? doc(k, m, dur) : () => n), K = { di: D("tx", tam.di), r: D("r", tam.r), sx: D("s", tam.sx, 1), sy: D("s", tam.sy, 1) }, [ox, oy] = tam.o.split(" ").map(Number);
  const dat = (t, x, y) => { const a = (K.r(t) * Math.PI) / 180, u = (x - ox) * K.sx(t), v = (y - oy) * K.sy(t), d = K.di(t); return [ox + u * Math.cos(a) - v * Math.sin(a) + hx * d, oy + u * Math.sin(a) + v * Math.cos(a) + hy * d]; };
  const [x1, y1, x2, y2] = C.tam, goc = [[x1, y1], [x2, y1], [x2, y2], [x1, y2]], doc_ = ([x, y]) => x * hx + y * hy, xaNghi = Math.max(...goc.map(doc_)), xa = (t) => Math.max(...goc.map((p) => doc_(dat(t, ...p)))) - xaNghi;
  // Mặt tấm đối diện mũi: quãng xa nhất mũi tới được mà còn cách mặt tấm CHAM.
  const gan = goc.filter((p) => doc_(p) < xaNghi - 1), mat = (t) => { const [a, b] = gan.map((p) => dat(t, ...p)), nx = b[1] - a[1], ny = a[0] - b[0], l = Math.hypot(nx, ny), k = (hx * nx + hy * ny) / l; return [((a[0] - T.chop[0]) * nx + (a[1] - T.chop[1]) * ny) / l / k, k]; }, toi = (t) => { const [m, k] = mat(t); return m - (1 + CHAM) / Math.abs(k); };
  const M0 = D("tx", ten.mui), mui = (t) => (t <= 0 || t >= dur ? 0 : Math.min(M0(t), toi(t - 8), toi(t), toi(t + 8))), muiS = ghi(mui, dur);
  const V = ["vach", "vong", "venh", "toac"].map((k) => D("tx", phong[k])), ep = (t) => Math.max(0, ...[-17, -11, -5, 0, 5, 11, 17].map((e) => xa(Math.max(0, t + e)) + VACH - 2));
  let giu = [0, 0, 0, 0]; // vách luôn làm tròn lên nên không khi nào hụt
  const F = dangNe(dur, "p", (t) => { const b = ep(t) + V[0](t), q = V.slice(1).map((f) => f(t)), L = (x, i) => Math.round(x / nac[i]) * nac[i]; if (b > giu[0] || b < giu[0] - 1.3 * nac[0] || q.some((x, i) => Math.abs(x - giu[i + 1]) > 0.8 * nac[i + 1]) || (!b && !q.some((x) => Math.abs(x) > 0.02))) giu = [Math.ceil(b / nac[0] - 1e-6) * nac[0], ...q.map((x, i) => L(x, i + 1))]; return giu; }, [0.01, 0.01, 0.01, 0.01], { tranh: h ? [h.tx, h.ty, h.r].filter(Boolean) : [] });
  const A = tenKeo(dur, T, { ...ten, mui: muiS }), TF = C.TF ? { ...T, duoi: C.TF } : T, duoiF = D("tx", ten.duoi), can = C.TF ? { canf: tenKeo(dur, TF, { ...ten, mui: muiS, duoi: ghi((t) => Math.max(0, duoiF(t)), dur) }).can } : {};
  // Ô trắng của Fill: mặt gần đi theo mặt tấm, sâu và rộng thì co lại cho bốn góc luôn nằm trọn trong vách (vách còn ít nhất 1,55), nên góc không bị vạt phẳng.
  const [u1, v1, u2, v2] = C.lo, SAU = 6, RONG = (hx ? v2 - v1 : u2 - u1) / 2, [lx, ly] = [hx ? (hx > 0 ? u1 : u2) : 12, hy ? (hy > 0 ? v1 : v2) : 12], m0 = mat(0)[0];
  const lo = khung(dur, `${lx} ${ly}`, undefined, (t) => {
    const r = K.r(t) * ngaLo, a = (Math.abs(r) * Math.PI) / 180, di = mat(t)[0] - m0, [kd, kr] = hx ? [K.sx(t), K.sy(t)] : [K.sy(t), K.sx(t)], sin = Math.sin(a), cos = Math.cos(a), ho_ = SAU + 0.4 + Math.max(0, xa(t) + VACH - 2) - di;
    let R = Math.min(RONG * kr, RONG + 0.3), S = SAU * kd;
    for (let i = 0; i < 6; i++) { S = Math.min(SAU * kd, (ho_ - R * sin) / cos); R = Math.min(RONG * kr, (RONG + 0.3 - S * sin) / cos); }
    return { [hx ? "tx" : "ty"]: (hx + hy) * di, r, [hx ? "sx" : "sy"]: S / SAU, [hx ? "sy" : "sx"]: R / RONG };
  }, [1, 2]);
  const B = { o: tam.o, [hx ? "tx" : "ty"]: hx + hy > 0 ? tam.di : tam.di.replace(/ (-?[\d.]+)(?=,|$)/g, (_, v) => ` ${-v}`), ...Object.fromEntries(["r", "sx", "sy"].filter((k) => tam[k]).map((k) => [k, tam[k]])) };
  const lop = (k, kieu, c) => lopDang(F, C.ve[k], kieu, c), o = (q) => o4(q, 1), veF = (p, d, x) => netDen(p === "can" && C.TF ? "canf" : p, d, 2, x), thanF = Object.values(noi({ a: veTen(TF, 1, veF).replace(/"canf"/g, '"can"') }, TF))[0].replace(/"can"/g, C.TF ? '"canf"' : '"can"');
  return {
    do: { mui, toi, xa, F }, // để đo khe, không thuộc spec
    spec: spec(dur, { ...(h ? { root: { o: "12 12", ...h } } : {}), ...F.bp, tam: B, ...nhe({ ...A, ...can, lo }) }, { tron: true }),
    ve: {
      ...noi({
        outline: lop("net", "net", 1) + mang("tam", o(C.tam), 2) + veTen(T, 2),
        "outline-duo": mo(0.3, lop("nen", "mang", 2)) + lop("net", "net", 1) + mang("tam", o(C.tam)) + veTen(T, 1),
        "fill-duo": mo(0.4, lop("dac", "mang", 2)) + mang("tam", o(C.tamD)) + veTen(T, 1),
      }, T),
      fill: khoet(den("lo", o4(C.lo, 1.6667)) + thanF, lop("khoet", "mang", 1)),
    },
  };
};
export const gon = ({ spec, ve }) => ({ spec, ve });
// ===== tile-to-bottom: búa máy =====
export default {
  y: "Búa máy: mũi tên rút cán lên cao qua khe nóc rồi dộng xuống tấm, tấm rơi nện đáy phòng, đáy tụt xuống một nấc, tấm bè ra, hai mép khe ở nóc toác vểnh lên, rồi tấm nẩy lên hất mũi tên về, nóc khép lại",
  ...gon(xo(860, "duoi", {
    tam: { o: "12 16.6667", di: "238L 0, 262L .9, 330L 3.4, 440L 3.4, 590S -.7, 720S .15, 800S 0", sy: "322L 1, 365O .76, 440S .88, 540S 1.1, 660S 1", sx: "322L 1, 365O 1.14, 440S 1.07, 540S .96, 660S 1" },
    phong: { vong: "330L 0, 372O .5, 450L .5, 540S 0", venh: "322L 0, 372O .85, 450L .85, 560S 0", toac: "322L 0, 372O .85, 450L .85, 560S 0" },
    ten: { mui: "150S -.9, 185L -.9, 238F .61, 330L 4, 345L 5, 440L 5, 600S -.8, 740S .15, 810S 0", duoi: "150S -1.9, 185L -1.9, 245F .2, 340L 3, 380O 3.3, 440L 3.3, 610S -.7, 750S .15, 820S 0", cup: "185L 0, 240F 6, 350O -10, 440L -10, 600S 4, 740S 0" },
  })),
};
