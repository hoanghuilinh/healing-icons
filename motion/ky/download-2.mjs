import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { gon } from "./circle-open-arrow-down-left.mjs";
// ===== Dùng chung: hộp hở miệng ở trên (download-2, download-3; dành cho cả export, import) =====
// Viền ghép từ hai môi, bốn góc bo (cung đổi góc quét), hai vách và đáy (chuỗi khúc nằm trên một cung tròn), chỗ nối luôn liền hướng nên phồng cong mà nét vẫn dày 2. Lúc nghỉ là nét gốc ("hy", "fy").
// H: { x1, x2, y1, y2: đường giữa nét; mep: môi dài tới đâu tính từ x1; nen: mép trên của nền Outline Duo; khuc: số khúc của đáy, 1 nếu không võng; vach: số khúc mỗi vách, không ghi thì bằng khuc }.
// moc: nhay (dời cả hộp, dương là xuống), lun (miệng hạ xuống, vách ngắn lại), ha (môi hé, độ; âm là mím vào trong), khep (mỗi môi dài thêm, để ngậm kín), phinh (vách phồng ra), vong (đáy võng).
// Dùng: spec(DUR, nhe({ ...hopMieng(DUR, H, moc), ...tenKeo(...) }), { tron: true }), ve: veHopMieng(H, T), hoặc veHopMieng(H, T, true) khi bản Fill là khối đặc khoét mũi tên. Mũi tên không tự đi theo `nhay`: cộng vào mốc của tên.
const R = 2.6667, L = 20, QUET = 130, RAD = Math.PI / 180, so = (n) => +n.toFixed(4);
const CUNG = "M12 12" + Array.from({ length: QUET / 10 }, (_, i) => { const u = (i + 1) * 10 * RAD; return `A${R} ${R} 0 0 1 ${so(12 + R * Math.sin(u))} ${so(12 + R * (1 - Math.cos(u)))}`; }).join("");
// Khúc thứ i trong n khúc của dây cung từ P tới Q phồng ra b về bên trái hướng đi: [đầu, góc (độ), dài].
const khucCung = (P, Q, b, n, i) => { const l = Math.hypot(Q[0] - P[0], Q[1] - P[1]), g = Math.atan2(Q[1] - P[1], Q[0] - P[0]), f = 2 * Math.atan((2 * b) / l), A = (j) => { if (Math.abs(f) < 1e-5) return [(l * j) / n, 0]; const r = l / 2 / Math.sin(f), q = -f + (2 * f * j) / n; return [l / 2 + r * Math.sin(q), r * (Math.cos(q) - Math.cos(f))]; }, V = (j) => { const [x, y] = A(j); return [P[0] + x * Math.cos(g) + y * Math.sin(g), P[1] + x * Math.sin(g) - y * Math.cos(g)]; }, [p, q] = [V(i), V(i + 1)]; return [p, Math.atan2(q[1] - p[1], q[0] - p[0]) / RAD, Math.hypot(q[0] - p[0], q[1] - p[1])]; };
const goc2 = (b, l) => (2 * Math.atan((2 * b) / l)) / RAD; // góc nghiêng ở hai đầu cung phồng
export const hopMieng = (dur, H, moc) => {
  const f = Object.fromEntries(["nhay", "lun", "ha", "khep", "phinh", "vong"].map((k) => [k, moc[k] ? doc("tx", moc[k], dur) : () => 0])), op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2], n = H.khuc ?? 1, nv = H.vach ?? n;
  const K = (g, o = "12 12", an = true) => { const q = khung(dur, o, undefined, g, DOI); let tr = null; if (q.r) q.r = q.r.split(", ").map((m) => { const [t, v] = m.split(" "); let x = +v; if (tr !== null) x -= 360 * Math.round((x - tr) / 360); tr = x; return `${t} ${so(x)}`; }).join(", "); return { ...q, ...(an ? { op: op.dong } : {}) }; };
  const B = { hy: { o: "12 12", op: op.yen }, fy: { o: "12 12", op: op.yen } };
  // Dáng lúc t, tính cho bên trái rồi soi gương: tâm hai góc bo, góc nghiêng của vách (pv), của đáy (pd).
  const dang = (t) => { const c1 = [H.x1 + R, H.y1 + R + f.nhay(t) + f.lun(t)], c2 = [H.x1 + R, H.y2 - R + f.nhay(t)], lv = c2[1] - c1[1], ld = H.x2 - H.x1 - 2 * R, pv = goc2(f.phinh(t), lv), pd = goc2(f.vong(t), ld); return { c1, c2, pv, pd, ha: f.ha(t) }; };
  const tron = (c, g) => [c[0] + R * Math.cos(g * RAD), c[1] + R * Math.sin(g * RAD)];
  const net_ = ([p, g, l], h) => ({ tx: (h > 0 ? p[0] : 24 - p[0]) - 12, ty: p[1] - 12, r: h > 0 ? g : 180 - g, d: (1 - l / (L + 12)) / 1.01 });
  const vach = (t, i) => { const d = dang(t); return khucCung(tron(d.c2, 180 - d.pv), tron(d.c1, 180 + d.pv), f.phinh(t), nv, i); };
  const l0 = H.y2 - H.y1 - 2 * R, ruot = (q) => Object.fromEntries(Object.entries(q).filter(([k]) => k !== "d")); // mảng tô đi theo nét nhưng không mang kênh d (mảng có d thì mờ dần)
  for (const [m, h] of [["t", 1], ["p", -1]]) {
    for (let i = 0; i < nv; i++) { B["v" + m + i] = K((t) => net_(vach(t, i), h)); }
    // Góc trên đi từ vách lên môi; góc dưới đi từ đáy lên vách.
    const cung = (c, g, q) => ({ tx: (h > 0 ? tron(c, g)[0] : 24 - tron(c, g)[0]) - 12, ty: tron(c, g)[1] - 12, r: h > 0 ? g + 90 : 90 - g, sy: h, d: (1 - q / QUET) / 1.01 });
    B["g" + m] = K((t) => { const d = dang(t); return cung(d.c1, 180 + d.pv, 90 - d.pv - d.ha); });
    B["h" + m] = K((t) => { const d = dang(t); return cung(d.c2, 90 + d.pd, 90 - d.pd - d.pv); });
    const moi = (t) => { const d = dang(t); return [tron(d.c1, 270 - d.ha), -d.ha, H.mep - R + f.khep(t)]; };
    B["m" + m] = K((t) => net_(moi(t), h)); B["M" + m] = ruot(B["m" + m]);
    if (nv > 1) B["V" + m] = K((t) => ({ ty: f.nhay(t) + f.lun(t), sx: Math.max(0, f.phinh(t)) / 2, sy: 1 - f.lun(t) / l0 }), `${h > 0 ? H.x1 : H.x2} ${so(H.y1 + R)}`);
    B["c" + m] = K((t) => ({ ty: dang(t).c1[1] - 12 })); B["e" + m] = K((t) => ({ ty: dang(t).c2[1] - 12 }));
  }
  for (let i = 0; i < n; i++) { const k = (t) => { const d = dang(t), p = tron(d.c2, 90 + d.pd), [a, g, l] = khucCung([24 - p[0], p[1]], p, f.vong(t), n, i); return [a, g, l]; }; B["d" + i] = K((t) => net_(k(t), 1)); }
  B.giua = K((t) => ({ ty: f.nhay(t) + f.lun(t) + Math.max(0, Math.sin(-f.ha(t) * RAD)) * (H.mep - R + f.khep(t)) }));
  if (n > 1) B.D = K((t) => ({ ty: f.nhay(t), sy: Math.max(0, f.vong(t)) / 2 }), `12 ${H.y2}`);
  B.long = K((t) => ({ ty: f.nhay(t) + H.y2 - R - 12 - (l0 - f.lun(t)) / 2, sx: 1 - (2 * Math.max(0, -f.phinh(t))) / (H.x2 - H.x1), sy: (l0 - f.lun(t)) / l0 }));
  return B;
};
const day = (n) => Array.from({ length: n }, (_, i) => i);
const nenNet = (part, d, them) => net(part, d, 1, them);
const PHU = { t: 1, p: -1 }, ca2 = (g) => Object.entries(PHU).map(([m, h]) => g(m, h)).join("");
const day_ = (x1, x2, yA, yB, y2) => `V${so(yB)}C${so(x2)} ${so(y2 - (y2 - yB) * 0.4475)} ${so(x2 - (y2 - yB) * 0.4475)} ${so(y2)} ${so(x2 - y2 + yB)} ${so(y2)}H${so(x1 + y2 - yB)}C${so(x1 + (y2 - yB) * 0.4475)} ${so(y2)} ${so(x1)} ${so(y2 - (y2 - yB) * 0.4475)} ${so(x1)} ${so(yB)}V${so(yA)}`;
/** Lược mốc sau `gon`: sai số 0,035 đơn vị, 0,25 độ, mắt không thấy ở 48 px mà dữ liệu nhẹ đi khoảng ba lần. */
export const nhe = (bp) => Object.fromEntries(Object.entries(gon(bp)).map(([n, b]) => [n, Object.fromEntries(Object.entries(b).map(([k, v]) => {
  if (["o", "up", "op", "deu"].includes(k)) return [k, v];
  const P = v.split(", ").map((m) => m.split("L ").map(Number)), e = { t: 0.035, r: 0.25, k: 0.25, s: 0.003, d: 0.0012 }[k[0]], le = k === "d" ? 4 : 3;
  const giu = (a, b) => { let w = e, j = -1; for (let i = a + 1; i < b; i++) { const d = Math.abs(P[i][1] - P[a][1] - ((P[b][1] - P[a][1]) * (P[i][0] - P[a][0])) / (P[b][0] - P[a][0])); if (d > w) { w = d; j = i; } } return j < 0 ? [b] : [...giu(a, j), ...giu(j, b)]; };
  return [k, [0, ...giu(0, P.length - 1)].map((i) => `${+P[i][0].toFixed(1)}L ${+P[i][1].toFixed(le)}`).join(", ")];
}))]));
/** Viền hộp. ve(part, d, them): cách vẽ nét; nghi: có vẽ cả nét nghỉ không. */
export const vienHop = (H, ve = nenNet, nghi = true) => {
  const { x1, x2, y1, y2, mep } = H, yA = y1 + R, yB = y2 - R, dai = day(H.khuc ?? 1), daiV = day(H.vach ?? H.khuc ?? 1), k = R * 0.4475, V = `M12 12h${L}v4v-8`;
  return (nghi ? ve("hy", `M${so(x2 - mep)} ${y1}H${so(x2 - R)}C${so(x2 - k)} ${y1} ${x2} ${so(y1 + k)} ${x2} ${so(yA)}${day_(x1, x2, yA, yB, y2)}C${x1} ${so(y1 + k)} ${so(x1 + k)} ${y1} ${so(x1 + R)} ${y1}H${so(x1 + mep)}`, "") : "")
    + ca2((m) => daiV.map((i) => ve("v" + m + i, V, AN)).join("") + ve("g" + m, CUNG, AN) + ve("h" + m, CUNG, AN) + ve("m" + m, V, AN)) + dai.map((i) => ve("d" + i, V, AN)).join("");
};
/** Ruột hộp, giấu dưới nét viền. tren: mép trên của phần giữa miệng; yen: path lúc nghỉ. */
export const ruotHop = (H, tren, yen, ve) => {
  const n = H.khuc ?? 1, nv = H.vach ?? n, P = (l, w, h = 1) => `M11.8 12H${so(12.2 + l)}V${12 + h * w}H11.8Z`, l0 = H.y2 - H.y1 - 2 * R;
  const tam = (x) => `M${so(x - R)} 12A${R} ${R} 0 0 1 ${so(x + R)} 12A${R} ${R} 0 0 1 ${so(x - R)} 12Z`;
  return ve("fy", yen, "") + ve("long", `M${so(H.x1)} ${so(12 - l0 / 2)}H${so(H.x2)}V${so(12 + l0 / 2)}H${so(H.x1)}Z`, AN) + ve("giua", `M${so(H.x1 + R + 0.5)} ${so(tren)}H${so(H.x2 - R - 0.5)}V${so(H.y1 + R + 2)}H${so(H.x1 + R + 0.5)}Z`, AN)
    + ca2((m, h) => (nv > 1 ? ve("V" + m, `M${so((h > 0 ? H.x1 : H.x2) + 2 * h)} ${so(H.y1 + R)}H${h > 0 ? H.x1 : H.x2}Q${so((h > 0 ? H.x1 : H.x2) - 3.4 * h)} ${so((H.y1 + H.y2) / 2)} ${h > 0 ? H.x1 : H.x2} ${so(H.y2 - R)}H${so((h > 0 ? H.x1 : H.x2) + 2 * h)}Z`, AN) : "") + ve("M" + m, P(H.mep - R, 4.6, h), AN) + ve("c" + m, tam(12 - h * (12 - H.x1 - R)), AN) + ve("e" + m, tam(12 - h * (12 - H.x1 - R)) + (h > 0 ? `M${so(H.x1 + R)} 10.4H13.6V${so(12 + R)}H${so(H.x1 + R)}Z` : `M10.4 10.4H${so(H.x2 - R)}V${so(12 + R)}H10.4Z`), AN)) + (n > 1 ? ve("D", `M${so(H.x1 + R)} ${so(H.y2 - 2)}V${H.y2}Q12 ${so(H.y2 + 3.4)} ${so(H.x2 - R)} ${H.y2}V${so(H.y2 - 2)}Z`, AN) : "");
};
const khoi = (x1, x2, y1, y2, r) => `M${so(x1 + r)} ${so(y1)}H${so(x2 - r)}C${so(x2 - r * 0.4475)} ${so(y1)} ${so(x2)} ${so(y1 + r * 0.4475)} ${so(x2)} ${so(y1 + r)}${day_(x1, x2, y1 + r, y2 - r, y2)}C${so(x1)} ${so(y1 + r * 0.4475)} ${so(x1 + r * 0.4475)} ${so(y1)} ${so(x1 + r)} ${so(y1)}Z`;
/** Khối đặc: ruột cộng viền, cùng một cách tô. mang_, net_: (part, d, them). */
export const khoiHop = (H, mang_, net_) => ruotHop(H, H.y1 - 1, khoi(H.x1 - 1, H.x2 + 1, H.y1 - 1, H.y2 + 1, R + 1), mang_) + vienHop(H, net_, false);
/** Bốn style; dac: bản Fill là khối đặc, mũi tên nằm trong là lỗ khoét, thò ra ngoài là màu 2. */
export const veHopMieng = (H, T, dac = false) => {
  const v = vienHop(H), denM = (p, d, them = "") => `<path data-part="${p}" fill="#000" d="${d}" ${them}/>`, denN = (p, d, a) => netDen(p, d, 2, a), K = (c) => khoiHop(H, (p, d, a) => mang(p, d, c, a), (p, d, a) => net(p, d, c, a));
  return {
    outline: v + veTen(T, 2),
    "outline-duo": mo(0.3, ruotHop(H, H.nen, khoi(H.x1, H.x2, H.nen, H.y2, R), (p, d, a) => mang(p, d, 2, a))) + v + veTen(T, 1),
    fill: dac ? khoet(veTen(T, 1, denN), K(1), "f") + khoet(khoiHop(H, denM, denN), veTen(T, 2), "g") : v + veTen(T, 2),
    "fill-duo": mo(0.4, K(2)) + veTen(T, 1),
  };
};
// ===== download-2 =====
const H = { x1: 3, x2: 21, y1: 4.3333, y2: 19.6667, mep: 4.6667, nen: 4, khuc: 5 }, T = { chop: [12, 15.6667], canh: [[16, 11.6667], [8, 11.6667]], duoi: [12, 4.3333] };
/** nuot: mọi bộ phận của một lượt nuốt; ten: mốc mũi tên. */
export const nuot = (dur, moc, ten) => spec(dur, nhe({ ...hopMieng(dur, H, moc), ...tenKeo(dur, T, ten) }), { tron: true });
export default {
  y: "Hai mép hộp há ngược lên, mũi tên rụt lại rồi lao tọt cả đuôi vào trong, hai mép ngậm kín miệng, bụng hộp phồng tròn nuốt ực một cái, rồi miệng ợ bật ra cho đuôi mũi tên thò lên như cũ",
  spec: nuot(960, {
    ha: "165S 24, 315L 24, 385G -7, 510L -7, 600S 15, 760G -2, 870G 0", khep: "315L 0, 385G 4.35, 510L 4.35, 580G 0",
    phinh: "165S -.4, 320L -.4, 420O 1.5, 510L 1.4, 650G -.3, 800G 0", vong: "320L 0, 420O 1.3, 510L 1.2, 650G -.25, 800G 0", nhay: "320L 0, 420O .6, 510L .6, 640G -.3, 800G 0",
  }, {
    mui: "165S -2.8, 205L -2.8, 325F 1.2, 400O 2.5, 510L 2.5, 650G -.7, 810G 0", duoi: "165S -2.1, 210L -2.1, 335F 4.2, 400O 5.4, 515L 5.4, 655G -.8, 815G 0", cup: "205L 0, 300S 8, 400O -5, 510L -5, 640G 0",
  }),
  ve: veHopMieng(H, T),
};
