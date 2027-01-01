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
// Mép nét khử răng cưa mà vẽ chồng hai lần thì đậm lên, nên khúc đầu tròn chồng nhau trông như chuỗi hạt. Vì vậy mỗi khúc cắt vuông, hai đầu chỉ dài thêm CHONG cộng phần bù góc gãy (mép ngoài hai khúc gặp nhau đúng một điểm); lõi mảnh bên trong lấp chỗ nối; đầu hở có nửa đĩa tròn riêng (bộ phận M, w).
const CHONG = 0.06;
// Khúc thứ i trong n khúc của dây cung từ P tới Q phồng ra b về bên trái hướng đi: [đầu, góc (độ), dài]; dau false: đầu thứ nhất là đầu hở, không kéo dài.
const khucCung = (P, Q, b, n, i, dau = true) => { const l = Math.hypot(Q[0] - P[0], Q[1] - P[1]), g = Math.atan2(Q[1] - P[1], Q[0] - P[0]), f = 2 * Math.atan((2 * b) / l), A = (j) => { if (Math.abs(f) < 1e-5) return [(l * j) / n, 0]; const r = l / 2 / Math.sin(f), q = -f + (2 * f * j) / n; return [l / 2 + r * Math.sin(q), r * (Math.cos(q) - Math.cos(f))]; }, lo = CHONG + Math.tan(Math.min(0.5, Math.abs(f) / n)), V = (j) => { const [x, y] = A(j); return [P[0] + x * Math.cos(g) + y * Math.sin(g), P[1] + x * Math.sin(g) - y * Math.cos(g)]; }, [p, q] = [V(i), V(i + 1)]; const d = Math.hypot(q[0] - p[0], q[1] - p[1]), a = lo * (dau || i ? 1 : 0), u = [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; return [[p[0] - u[0] * a, p[1] - u[1] * a], Math.atan2(u[1], u[0]) / RAD, d + a + lo]; };
const goc2 = (b, l) => (2 * Math.atan((2 * b) / l)) / RAD; // góc nghiêng ở hai đầu cung phồng
export const hopMieng = (dur, H, moc) => {
  const f = Object.fromEntries(["nhay", "lun", "ha", "khep", "phinh", "vong"].map((k) => [k, moc[k] ? doc("tx", moc[k], dur) : () => 0])), op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2], n = H.khuc ?? 1, nv = H.vach ?? n;
  const K = (g, o = "12 12", an = true) => { const q = khung(dur, o, undefined, g, DOI); let tr = null; if (q.r) q.r = q.r.split(", ").map((m) => { const [t, v] = m.split(" "); let x = +v; if (tr !== null) x -= 360 * Math.round((x - tr) / 360); tr = x; return `${t} ${so(x)}`; }).join(", "); return { ...q, ...(an ? { op: op.dong } : {}) }; };
  const B = { hy: { o: "12 12", op: op.yen }, fy: { o: "12 12", op: op.yen } };
  // Dáng lúc t, tính cho bên trái rồi soi gương: tâm hai góc bo, góc nghiêng của vách (pv), của đáy (pd).
  const dang = (t) => { const c1 = [H.x1 + R, H.y1 + R + f.nhay(t) + f.lun(t)], c2 = [H.x1 + R, H.y2 - R + f.nhay(t)], lv = c2[1] - c1[1], ld = H.x2 - H.x1 - 2 * R, pv = goc2(f.phinh(t), lv), pd = goc2(f.vong(t), ld); return { c1, c2, pv, pd, ha: f.ha(t) }; };
  const tron = (c, g) => [c[0] + R * Math.cos(g * RAD), c[1] + R * Math.sin(g * RAD)];
  const net_ = ([p, g, l], h) => ({ tx: (h > 0 ? p[0] : 24 - p[0]) - 12, ty: p[1] - 12, r: h > 0 ? g : 180 - g, d: (1 - l / (L + 12)) / 1.01 });
  const vach = (t, i) => { const d = dang(t); return khucCung(tron(d.c1, 180 + d.pv), tron(d.c2, 180 - d.pv), -f.phinh(t), nv, i, H.mep > 0); };
  const l0 = H.y2 - H.y1 - 2 * R, ruot = (q) => Object.fromEntries(Object.entries(q).filter(([k]) => k !== "d")); // mảng tô đi theo nét nhưng không mang kênh d (mảng có d thì mờ dần)
  for (const [m, h] of [["t", 1], ["p", -1]]) {
    for (let i = 0; i < nv; i++) { B["v" + m + i] = K((t) => net_(vach(t, i), h)); if (!H.mep) B["w" + m] = ruot(B["v" + m + 0]); }
    // Góc trên đi từ vách lên môi; góc dưới đi từ đáy lên vách.
    const cung = (c, g0, q0, e = (2.5 * CHONG / R) / RAD, g = g0 - e, q = q0 + 2 * e) => ({ tx: (h > 0 ? tron(c, g)[0] : 24 - tron(c, g)[0]) - 12, ty: tron(c, g)[1] - 12, r: h > 0 ? g + 90 : 90 - g, sy: h, d: (1 - q / QUET) / 1.01 });
    B["g" + m] = K((t) => { const d = dang(t); return cung(d.c1, 180 + d.pv, 90 - d.pv - d.ha); });
    B["h" + m] = K((t) => { const d = dang(t); return cung(d.c2, 90 + d.pd, 90 - d.pd - d.pv); });
    const moi = (t) => { const d = dang(t); const p = tron(d.c1, 270 - d.ha), l = H.mep - R + f.khep(t), g = -d.ha * RAD; return [[p[0] + l * Math.cos(g), p[1] + l * Math.sin(g)], 180 - d.ha, l + CHONG]; }; // từ đầu hở về góc
    B["m" + m] = K((t) => net_(moi(t), h)); B["M" + m] = ruot(B["m" + m]);
    if (nv > 1) B["V" + m] = K((t) => ({ ty: f.nhay(t) + f.lun(t), sx: Math.max(0, f.phinh(t)) / 2, sy: 1 - f.lun(t) / l0 }), `${h > 0 ? H.x1 : H.x2} ${so(H.y1 + R)}`);
    B["c" + m] = K((t) => ({ ty: dang(t).c1[1] - 12 })); B["e" + m] = K((t) => ({ ty: dang(t).c2[1] - 12 }));
  }
  for (let i = 0; i < n; i++) { const k = (t) => { const d = dang(t), p = tron(d.c2, 90 + d.pd), [a, g, l] = khucCung([24 - p[0], p[1]], p, f.vong(t), n, i); return [a, g, l]; }; B["d" + i] = K((t) => net_(k(t), 1)); }
  B.giua = K((t) => ({ ty: f.nhay(t) + f.lun(t) + (f.ha(t) > 0 ? -0.5 * Math.sin(f.ha(t) * RAD) * (H.mep - R) : Math.sin(-f.ha(t) * RAD) * (H.mep - R + f.khep(t))) }));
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
  const { x1, x2, y1, y2, mep } = H, yA = y1 + R, yB = y2 - R, dai = day(H.khuc ?? 1), daiV = day(H.vach ?? H.khuc ?? 1), k = R * 0.4475, V = `M12 12h${L}v4v-8`, { khuc_, dia } = veKhuc(ve), it = (H.khuc ?? 1) === 1, loi = (i, m) => i % 2 === 0 || i === m.length - 1; // khối đặc có ruột bên dưới nên bớt lõi
  return (nghi ? ve("hy", `M${so(x2 - mep)} ${y1}H${so(x2 - R)}C${so(x2 - k)} ${y1} ${x2} ${so(y1 + k)} ${x2} ${so(yA)}${day_(x1, x2, yA, yB, y2)}C${x1} ${so(y1 + k)} ${so(x1 + k)} ${y1} ${so(x1 + R)} ${y1}H${so(x1 + mep)}`, "") : "")
    + ca2((m) => daiV.map((i) => khuc_("v" + m + i, V, (nghi || it) && loi(i, daiV))).join("") + khuc_("h" + m, CUNG, !nghi && !it) + (mep ? khuc_("g" + m, CUNG, false) + khuc_("m" + m, V, nghi || it) + dia("M" + m) : dia("w" + m))) + dai.map((i) => khuc_("d" + i, V, loi(i, dai))).join("");
};
/** Ruột hộp, giấu dưới nét viền. tren: mép trên của phần giữa miệng; yen: path lúc nghỉ. */
export const ruotHop = (H, tren, yen, ve) => {
  const n = H.khuc ?? 1, nv = H.vach ?? n, P = (l, w, h = 1) => `M11.8 12H${so(12.2 + l)}V${12 + h * w}H11.8Z`, l0 = H.y2 - H.y1 - 2 * R;
  const tam = (x) => `M${so(x - R)} 12A${R} ${R} 0 0 1 ${so(x + R)} 12A${R} ${R} 0 0 1 ${so(x - R)} 12Z`;
  return ve("fy", yen, "") + ve("long", `M${so(H.x1)} ${so(12 - l0 / 2)}H${so(H.x2)}V${so(12 + l0 / 2)}H${so(H.x1)}Z`, AN) + ve("giua", `M${so(H.x1 + R + 0.7)} ${so(tren)}H${so(H.x2 - R - 0.7)}V${so(H.y1 + R + 2)}H${so(H.x1 + R + 0.7)}Z`, AN)
    + ca2((m, h) => (nv > 1 ? ve("V" + m, `M${so((h > 0 ? H.x1 : H.x2) + 2 * h)} ${so(H.y1 + R)}H${h > 0 ? H.x1 : H.x2}Q${so((h > 0 ? H.x1 : H.x2) - 3.4 * h)} ${so((H.y1 + H.y2) / 2)} ${h > 0 ? H.x1 : H.x2} ${so(H.y2 - R)}H${so((h > 0 ? H.x1 : H.x2) + 2 * h)}Z`, AN) : "") + ve("M" + m, P(H.mep - R + 1.3, 4.6, -h).replace(/11\.8/g, "11.4"), AN) + ve("c" + m, tam(12 - h * (12 - H.x1 - R)), AN) + ve("e" + m, tam(12 - h * (12 - H.x1 - R)) + (h > 0 ? `M${so(H.x1 + R)} 10.4H13.6V${so(12 + R)}H${so(H.x1 + R)}Z` : `M10.4 10.4H${so(H.x2 - R)}V${so(12 + R)}H10.4Z`), AN)) + (n > 1 ? ve("D", `M${so(H.x1 + R)} ${so(H.y2 - 2)}V${H.y2}Q12 ${so(H.y2 + 3.4)} ${so(H.x2 - R)} ${H.y2}V${so(H.y2 - 2)}Z`, AN) : "");
};
/** Vẽ một khúc nét: cắt vuông hai đầu (w 2), lõi mảnh đầu tròn (1,3) thò qua mối nối ở hai đầu nên chỉ cần ở cách một khúc, nửa đĩa tròn cho đầu hở (1). Dùng cho mọi nét ghép từ nhiều khúc. */
export const veKhuc = (ve) => { const mi = (p, d, w = 2) => ve(p, d, AN).replace(/stroke-linecap="round"/, `stroke-linecap="${w === 1.3 ? "round" : "butt"}"`).replace(/stroke-width="[^"]*"/, `stroke-width="${w}"`); return { khuc_: (p, d, loi = true) => mi(p, d) + (loi ? mi(p, d, 1.3) : ""), dia: (p) => mi(p, "M12.12 11.5H12A.5.5 0 0 0 12 12.5H12.12", 1) }; };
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
// ===== Hộp vẽ liền một đường: khi vách phồng cong thì mỗi dáng là một đường kín cung thật, thay nhau từng khung (không mối nối, không gãy khúc) =====
// H và moc như hopMieng. parts: { ...hopLien(dur, H, moc), ...tenKeo(...) }; ve: veHopLien(dur, H, moc, T). Dáng gần như đứng yên thì gộp chung một đường.
// Lúc đổi hình tránh các khung của màn 60, 90, 120, 144 Hz (quãng đổi 1,6 ms: hình mới hiện đủ trong 0,6 ms rồi `track` mới tắt hình cũ; để 0,6 chứ không 1 vì sai số số thực làm `track` bỏ sót), để khung nào cũng đúng một hình.
// Bộ nướng khung (samplePlan) lấy mẫu đều rồi bỏ mốc nào cách mẫu trước dưới 0,5 ms: mốc bị bỏ là hai hình mờ chéo suốt một khung, nên tránh cả chỗ đó.
const docDoi = (t, dur) => {
  const g = dur / Math.round(dur * 0.06), du = (x, k) => x - Math.floor(x / k + 1e-6) * k, hong = (x) => [0, 0.6, 1, 1.6].some((k) => du(x + k, g) < 0.56);
  const xa = (x) => Math.min(...[60, 90, 120, 144].map((hz) => { const k = 1000 / hz, u = du(x, k); return Math.min(u, k - u - 1.6); }));
  let tot = null;
  for (let x = Math.max(2, t - 7); x < t + 7; x += 0.1) { const y = +x.toFixed(1); if (!hong(y) && (tot === null || xa(y) > xa(tot))) tot = y; }
  return tot;
};
const dangLien = (dur, H, moc) => {
  const f = ["nhay", "lun", "ha", "khep", "phinh", "vong"].map((k) => (moc[k] ? doc("tx", moc[k], dur) : () => 0)), K60 = 1000 / 60, n = Math.ceil((dur - 8) / K60), T = (i) => (i ? docDoi(i * K60 - 8.5, dur) : 0), ra = [];
  for (let i = 0; i < n; i++) {
    const v = f.map((g) => g(Math.min(dur, i * K60))), cu = ra.at(-1);
    if (cu && v.every((x, j) => Math.abs(x - cu.v[j]) < (j === 2 ? 0.4 : 0.02))) cu.b = T(i + 1); else ra.push({ v, a: T(i), b: T(i + 1) });
  }
  return ra;
};
export const hopLien = (dur, H, moc) => {
  const yen = { o: "12 12", op: `0L 1, 1L 0, ${dur - 4}L 0, ${dur - 3}L 1` }, m = dangLien(dur, H, moc), gio = (x) => +x.toFixed(1);
  return { hy: yen, fy: yen, ...Object.fromEntries(m.map(({ a, b }, i) => [`k${i}`, { o: "12 12", op: [i ? `0L 0, ${gio(a)}L 0, ${gio(a + 0.6)}L 1` : "0L 0, 1L 1", i < m.length - 1 ? `${gio(b)}L 1, ${gio(b + 0.6)}L 0` : `${dur - 4}L 1, ${dur - 3}L 0`].join(", ") }])) };
};
const duongLien = (H, [nhay, lun, ha, khep, phinh, vong]) => {
  const c1 = [H.x1 + R, H.y1 + R + nhay + lun], c2 = [H.x1 + R, H.y2 - R + nhay], pv = goc2(phinh, c2[1] - c1[1]), pd = goc2(vong, H.x2 - H.x1 - 2 * R), P = (c, g) => [c[0] + R * Math.cos(g * RAD), c[1] + R * Math.sin(g * RAD)], x2 = (n) => +n.toFixed(2);
  const goc = P(c1, 270 - ha), l = H.mep - R + khep, moi = [goc[0] + l * Math.cos(ha * RAD), goc[1] - l * Math.sin(ha * RAD)], a = P(c1, 180 + pv), b = P(c2, 180 - pv), c = P(c2, 90 + pd), soi = ([x, y]) => [24 - x, y], w = (p) => p.map(x2).join(" ");
  // Cung nối hai điểm, tiếp tuyến liền với góc bo ở hai đầu (q: góc nghiêng ở đầu cung, dương là phồng ra).
  const cung = (p, d, q) => { const r = Math.hypot(d[0] - p[0], d[1] - p[1]) / 2 / Math.sin(Math.abs(q) * RAD); return Math.abs(q) < 0.15 ? `L${w(d)}` : `A${x2(r)} ${x2(r)} 0 0 ${q > 0 ? 0 : 1} ${w(d)}`; }, bo = (d) => `A${x2(R)} ${x2(R)} 0 0 0 ${w(d)}`;
  return { d: `M${w(moi)}L${w(goc)}${bo(a)}${cung(a, b, pv)}${bo(c)}${cung(c, soi(c), pd)}${bo(soi(b))}${cung(soi(b), soi(a), pv)}${bo(soi(goc))}L${w(soi(moi))}`, moi, mieng: (len) => `L${x2(24 - moi[0])} ${x2(moi[1] - len)}Q12 ${x2(moi[1] - len + 2.4 * Math.max(0, Math.sin(ha * RAD)))} ${x2(moi[0])} ${x2(moi[1] - len)}Z` };
};
/** Bốn style của hộp vẽ liền, bản Fill là nét như Outline. */
export const veHopLien = (dur, H, moc, T) => {
  const m = dangLien(dur, H, moc).map(({ v }) => duongLien(H, v)), moi_ = (g) => m.map((q, i) => g(`k${i}`, q)).join("");
  const nghi = /d="([^"]+)"/.exec(vienHop(H, nenNet, true))[1], vien = net("hy", nghi) + moi_((k, q) => net(k, q.d, 1, AN)), nen = mang("fy", khoi(H.x1, H.x2, H.nen, H.y2, R), 2) + moi_((k, q) => mang(k, q.d + q.mieng(H.y1 - H.nen), 2, AN));
  const dac = mang("fy", khoi(H.x1 - 1, H.x2 + 1, H.y1 - 1, H.y2 + 1, R + 1), 2) + moi_((k, q) => net(k, q.d + q.mieng(0), 2, AN).replace('fill="none"', "").replace('style="stroke:', 'style="fill:var(--hi-c2,currentColor);stroke:'));
  return { outline: vien + veTen(T, 2), "outline-duo": mo(0.3, nen) + vien + veTen(T, 1), fill: vien + veTen(T, 2), "fill-duo": mo(0.4, dac) + veTen(T, 1) };
};
// ===== download-2 =====
const H = { x1: 3, x2: 21, y1: 4.3333, y2: 19.6667, mep: 4.6667, nen: 4 }, T = { chop: [12, 15.6667], canh: [[16, 11.6667], [8, 11.6667]], duoi: [12, 4.3333] };
/** nuot: { spec, ve } của một lượt nuốt; moc: mốc của hộp; ten: mốc mũi tên. */
export const nuot = (dur, moc, ten) => ({ spec: spec(dur, { ...hopLien(dur, H, moc), ...nhe(tenKeo(dur, T, ten)) }, { tron: true }), ve: veHopLien(dur, H, moc, T) });
export default {
  y: "Hai mép hộp há ngược lên, mũi tên rụt lại rồi lao tọt cả đuôi vào trong, hai mép ngậm kín miệng, bụng hộp phồng tròn nuốt ực một cái, rồi miệng ợ bật ra cho đuôi mũi tên thò lên như cũ",
  ...nuot(960, {
    ha: "165S 24, 315L 24, 385G -7, 510L -7, 600S 15, 760G -2, 870G 0", khep: "315L 0, 385G 4.35, 510L 4.35, 580G 0",
    phinh: "165S -.4, 320L -.4, 420O 1.5, 510L 1.4, 650G -.3, 800G 0", vong: "320L 0, 420O 1.3, 510L 1.2, 650G -.25, 800G 0", nhay: "320L 0, 420O .6, 510L .6, 640G -.3, 800G 0",
  }, {
    mui: "165S -2.8, 205L -2.8, 325F .7, 405O 2.5, 510L 2.5, 650G -.7, 810G 0", duoi: "165S -2.1, 210L -2.1, 335F 3.7, 405O 5.4, 515L 5.4, 655G -.8, 815G 0", cup: "205L 0, 300S 8, 400O -5, 510L -5, 640G 0",
  }),
};
