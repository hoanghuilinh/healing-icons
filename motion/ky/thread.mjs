import { spec, net, mang, mo, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { chay } from "./msg-dotted.mjs";
import { chia } from "./link-2-slash.mjs";
const TREN = "M5.5566 5.4065L4.604 3.8587C4.1933 3.192 4.6733 2.3347 5.456 2.3347H18.544C19.3267 2.3347 19.8053 3.192 19.396 3.8587L17.6667 6.668V14.668", DUOI = "M18.4431 18.5932L19.396 20.1413C19.8067 20.808 19.3267 21.6653 18.544 21.6653H5.4561C4.6734 21.6653 4.1947 20.808 4.6041 20.1413L6.3334 17.332V9.3333";
const DUOIT = "M17.6667 14.6693L20.096 14.0973C21.888 13.676 22.9987 11.8813 22.5773 10.0893", VONG = ["M17.6667 6.6667L6.3333 9.3333", "M17.6667 10.6667L6.3333 13.3333", "M17.6667 14.6667L6.3333 17.3333"];
// Fill: ống đặc, khe trắng giữa các lớp chỉ trôi xuống; mép trên mép dưới là hai đĩa chặn, không bị khoét.
const DIA1 = "M5.3333 6.9493L3.7533 4.3813C3.3747 3.7653 3.3573 2.9907 3.7107 2.3573S4.7333 1.332 5.4573 1.332H18.544C19.268 1.332 19.9373 1.724 20.2907 2.3573S20.6267 3.7653 20.248 4.3813L18.82 6.7013Z", DIA2 = "M5.18 17.2987L3.752 19.6187C3.372 20.2347 3.356 21.0093 3.7093 21.6427S4.732 22.668 5.456 22.668H18.544C19.268 22.668 19.9373 22.276 20.2907 21.6427S20.6267 20.2347 20.248 19.6187L18.668 17.0507Z", LOI = "M5.3333 4H18.6667V20H5.3333Z";
const YENF = ["M5.3333 6.9493v2.9253l13.4867-3.1733 1.4267-2.32c.38-.616.396-1.3907.0427-2.024s-1.0227-1.0253-1.7467-1.0253H5.456c-.724 0-1.3933.392-1.7467 1.0253s-.336 1.408.0427 2.024l1.58 2.568Z", "M18.6667 8.792L5.3333 11.9293V15.208L18.6667 12.0707Z", "M20.348 15.7853c2.3267-.548 3.7733-2.8853 3.2253-5.2107-.1267-.5373-.664-.872-1.2027-.744-.5373.1267-.8707.6653-.744 1.2027.2947 1.252-.484 2.5107-1.7373 2.8053L5.18 17.2987l-1.428 2.32c-.38.616-.396 1.3907-.0427 2.024s1.0227 1.0253 1.7467 1.0253H18.544c.724 0 1.3933-.392 1.7467-1.0253s.336-1.408-.0427-2.024l-1.58-2.568v-.868l1.6813-.396Z"];
const ONG = "M3.7522 4.3826C2.9308 3.0483 3.8928 1.3347 5.456 1.3347H18.544C20.1099 1.3347 21.0659 3.0502 20.2481 4.382L18.6667 6.9512V17.0436L20.2543 19.6281C21.0297 20.9251 20.1369 22.6653 18.544 22.6653H5.456C3.8901 22.6653 2.9341 20.95 3.7518 19.6181L5.3333 17.0489V6.9556L3.7522 4.3826Z";
const BUOC = 4, BUOCF = 5.35, TU = [-2, -1, 0, 1, 2], kep = (v) => Math.min(1, Math.max(0, v)), n4 = (v) => +v.toFixed(4);
/** Độ dài đường gồm khúc thẳng và khúc cong (M L C, toạ độ tuyệt đối). */
const doDai = (d) => { let s = 0, x = 0, y = 0; for (const [, c, n] of d.matchAll(/([MLC])([^MLC]*)/g)) { const v = n.match(/-?[\d.]+/g).map(Number); if (c === "M") [x, y] = v; else if (c === "L") { s += Math.hypot(v[0] - x, v[1] - y); [x, y] = v; } else for (let i = 0; i < v.length; i += 6) { const [a, b, e, f, g, h] = v.slice(i, i + 6); let [p, q] = [x, y]; for (let k = 1; k <= 40; k++) { const t = k / 40, u = 1 - t, X = u ** 3 * x + 3 * u * u * t * a + 3 * u * t * t * e + t ** 3 * g, Y = u ** 3 * y + 3 * u * u * t * b + 3 * u * t * t * f + t ** 3 * h; s += Math.hypot(X - p, Y - q); [p, q] = [X, Y]; } [x, y] = [g, h]; } } return s; };
/** Đuôi chỉ nối dài thêm đoạn them sau đầu chỉ. */
const duoiDai = (goc, them) => { const d = goc + them; return { d: chia(d), nghi: doDai(goc), dai: doDai(d) }; };
const GOCF = "M18.6667 15.1543L20.119 14.812C21.909 14.391 23.021 12.593 22.6 10.804";
/** Bỏ mốc thừa: mốc có cả hai bên cùng giá trị. */
const gon = (p) => Object.fromEntries(Object.entries(p).map(([k, s]) => { if (k !== "ty" && k !== "d") return [k, s]; const m = s.split(", "), v = m.map((x) => x.split(" ")[1]); return [k, m.filter((_, i) => !i || i === m.length - 1 || v[i] !== v[i - 1] || v[i] !== v[i + 1]).join(", ")]; }));
/** Ống chỉ quay: quay là số vòng chỉ đã trôi xuống (dứt ở số chẵn); keo: đuôi dài thêm mấy đơn vị; ong: cả ống; vay: đuôi chỉ quất quanh chỗ rời ống; them: đoạn đuôi nối dài ở nét và ở Fill. */
export const cuonChi = (dur, { quay, keo, ong, vay, them }) => {
  const Q = track("tx", quay, dur), K = track("tx", keo, dur), op = yenDong(dur), A = duoiDai(DUOIT, them[0]), B = duoiDai(GOCF, them[1]), chi = { o: "12 12", up: "ong" };
  // Lớp chỉ ló ra từ đầu trái dưới đĩa trên (v), chui vào đĩa dưới cũng từ đầu trái (w): nét thu theo d nên đầu luôn tròn. Dải nền nhạt giữa hai lớp (t, u) ló ra cùng lớp trên nó, chui đi cùng lớp dưới nó.
  const ra = (y) => kep((3.3 + y) / 2.6667), vao = (y) => kep((y - 8.6) / 2.6667), yL = (i, t) => BUOC * (i + tai(Q, t));
  // Đổi từ nét vẽ xuôi sang nét vẽ ngược: nét mới hiện đủ từ 7,9, nét cũ chỉ tắt ở 8,5 trong 1 ms, nên không khung nào hở.
  const doi = (i, them) => Array.from({ length: dur }, (_, t) => t).filter((t) => yL(i, t) + them > 8.5 !== yL(i, t + 1) + them > 8.5).flatMap((t) => [t, t + 1]);
  const mot = (f, them) => gon({ ...khung(dur, "12 12", "ong", f, them), op: op.dong });
  const len = (i, them) => mot((t) => { const y = yL(i, t), d = y + them > 8.5 ? 1 : 1 - ra(y); return { ty: Math.min(11.3, Math.max(-3.3, y)), d: d / 1.01 }; }, doi(i, them)), xuong = (i, them) => mot((t) => { const y = yL(i, t), d = y + them > 7.9 ? vao(y + them) : 1; return { ty: Math.min(11.3, Math.max(-3.3, y)), d: d / 1.01 }; }, doi(i, them));
  const lop = Object.fromEntries(TU.flatMap((i) => [[`v${i + 2}`, len(i, 0)], [`w${i + 2}`, xuong(i, 0)], ...(i < 2 ? [[`t${i + 2}`, len(i, BUOC)], [`u${i + 2}`, xuong(i, BUOC)]] : [])]));
  return spec(dur, {
    ong: { o: "12 21.6667", ...ong }, yen: { ...chi, op: op.yen }, dong: { ...chi, op: op.dong }, ...lop,
    khe: { ...khung(dur, "12 12", "ong", (t) => ({ ty: BUOCF * tai(Q, t) })) },
    mau: { ...khung(dur, "12 12", "ong", (t) => ({ ty: BUOCF * tai(Q, t) })), op: op.dong },
    duoi: { ...khung(dur, "17.6667 14.6667", "ong", (t) => ({ d: (1 - (A.nghi + tai(K, t)) / A.dai) / 1.01 })), r: vay, op: op.dong },
    duoF: { ...khung(dur, "18.6667 15.2", "ong", (t) => ({ d: (1 - (B.nghi + tai(K, t)) / B.dai) / 1.01 })), r: vay, op: op.dong },
  }, { tron: true });
};
/** Hình bốn style; them như ở cuonChi. */
export const veChi = (them) => {
  const A = duoiDai(DUOIT, them[0]).d, B = duoiDai(GOCF, them[1]).d;
  const lop = (c) => TU.map((i) => net(`v${i + 2}`, "M6.3333 9.3333L17.6667 6.6667", c, AN) + net(`w${i + 2}`, "M17.6667 6.6667L6.3333 9.3333", c, AN)).join("");
  const chi = (c) => net("yen", DUOIT, c) + VONG.map((d) => net("yen", d, c)).join("") + lop(c) + net("duoi", A, c, AN);
  const dai = (n, d) => `<path data-color="color-2" data-part="${n}" fill="none" style="stroke:var(--hi-c2,currentColor)" stroke-width="3.8937" d="${d}" ${AN}/>`;
  const nen = TU.slice(0, -1).map((i) => dai(`t${i + 2}`, "M6.3333 11.3333L17.6667 8.6667") + dai(`u${i + 2}`, "M17.6667 8.6667L6.3333 11.3333")).join("");
  const khe = [-3, -2, -1, 0, 1].map((i) => netDen("khe", `M4 ${n4(11.2155 + BUOCF * i)}L20 ${n4(7.4505 + BUOCF * i)}`)).join("");
  const mau = [-4, -2, 0].map((i) => mang("mau", `M18.6667 ${n4(8.3 + BUOCF * i)}L5.3333 ${n4(11.4373 + BUOCF * i)}V${n4(15.7 + BUOCF * i)}L18.6667 ${n4(12.5627 + BUOCF * i)}Z`, 2, AN)).join("");
  return {
    outline: chi(2) + net("ong", DUOI) + net("ong", TREN),
    "outline-duo": mo(0.3, mang("yen", "M6.3407 9.3433L17.6667 6.6766V14.6667L6.3407 17.3333Z", 2), nen) + chi() + net("ong", DUOI) + net("ong", TREN),
    fill: mang("yen", YENF[0]) + mang("yen", YENF[1], 2) + mang("yen", YENF[2]) + khoet(khe + `<path data-part="ong" fill="#fff" d="${DIA1}${DIA2}"/>` + den("ong", "M-12-80H36V4H-12ZM-12 20H36V60H-12Z"), mang("dong", LOI, 1, AN) + mau) + mang("dong", DIA1, 1, AN) + mang("dong", DIA2, 1, AN) + net("duoF", B, 1, AN),
    "fill-duo": mang("ong", ONG, 2, 'opacity=".4"') + chi(),
  };
};
const THEM = ["C22.1559 8.2973 21.9 6.9 22.5 5.2", "C22.1793 9.012 21.9 7.4 22.5 5.6"], DUR = 900;
export default {
  y: "Đuôi chỉ bị giật: sợi chùng lại lấy đà rồi vọt dài ra uốn như con rắn, ống chỉ ngả theo và quay tít, các lớp chỉ trôi xuống nối nhau chui dưới đĩa, rồi ống khựng, sợi cuốn ngắn về và quất nhẹ",
  spec: cuonChi(DUR, {
    quay: `130S -.3, 165L -.3, ${chay(165, -0.3, 545, 2.16)}, 720G 1.96, 860G 2`, keo: "130S -2, 165L -2, 440O 4.4, 540L 4.4, 750G -.5, 870G 0", them: THEM,
    ong: { r: "130S -2.5, 165L -2.5, 350O 4, 520L 4, 730G -1.2, 870G 0", tx: "130S -.2, 165L -.2, 300O -1.3, 520L -1.3, 730G 0" },
    vay: "130S -5, 165L -5, 290S 2, 420S -5, 540S 1, 720G -3, 860G 0",
  }),
  ve: veChi(THEM),
};
