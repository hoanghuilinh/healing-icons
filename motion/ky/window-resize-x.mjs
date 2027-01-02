import { spec, net, mo, khoet } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { khung, netDen } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { duongHop } from "./square-caret-down.mjs";
// ===== Dùng chung cho window-resize-x, -2: mũi tên hai đầu nằm ngang, mỗi đầu đi riêng, thân tự dài ngắn theo =====
const s = (n) => `${+n.toFixed(4)}`, X0 = 7.3, X1 = 16.7;
/** Mốc chẵn ms, giá trị ba số lẻ: nhẹ dữ liệu, lệch dưới 0,01 đơn vị. */
export const tron = (bp) => Object.fromEntries(Object.entries(bp).map(([n, b]) => [n, Object.fromEntries(Object.entries(b).map(([k, v]) => [k, k === "o" || k === "up" || k === "op" ? v : v.replace(/([\d.]+)L (-?[\d.]+)/g, (_, t, x) => `${Math.round(t)}L ${+(+x).toFixed(k[0] === "s" ? 3 : 2)}`)]))]));
/** trai, phai: hàm theo ms, mỗi chóp đi ra bao nhiêu; cup: mốc hai cánh khép về thân (độ); chop: chóp trái lúc nghỉ [x, y]. */
export const haiDau = (dur, [x, y], { trai, phai, cup }) => {
  const C = cup ? doc("tx", cup, dur) : () => 0, dau = (i, f) => { const o = `${s(i ? 24 - x : x)} ${s(y)}`, k = i ? 1 : -1; return { [`m${i}`]: khung(dur, o, undefined, (t) => ({ tx: k * f(t) })), [`m${i}a`]: khung(dur, o, `m${i}`, (t) => ({ r: -k * C(t) })), [`m${i}b`]: khung(dur, o, `m${i}`, (t) => ({ r: k * C(t) })) }; };
  return tron(nhe({ ...dau(0, trai), ...dau(1, phai), than: khung(dur, `12 ${s(y)}`, undefined, (t) => ({ tx: (phai(t) - trai(t)) / 2, sx: (X1 - X0 + phai(t) + trai(t)) / (X1 - X0) })) }));
};
/** Hai đầu thân giấu trong hai đầu tên nên kéo dài mà không thấy méo. */
export const veHaiDau = ([x, y], ve) => [0, 1].map((i) => { const X = i ? 24 - x : x, k = i ? -1 : 1; return ve(`m${i}a`, `M${s(X)} ${s(y)}l${2.6667 * k}-2.6667`) + ve(`m${i}b`, `M${s(X)} ${s(y)}l${2.6667 * k} 2.6667`); }).join("") + ve("than", `M${X0} ${s(y)}H${X1}`);
/** Lược mốc [ms, giá trị], sai số e. */
export const luoc = (P, e) => { const giu = (a, b) => { let w = e, j = -1; for (let i = a + 1; i < b; i++) { const d = Math.abs(P[i][1] - P[a][1] - ((P[b][1] - P[a][1]) * (P[i][0] - P[a][0])) / (P[b][0] - P[a][0])); if (d > w) { w = d; j = i; } } return j < 0 ? [b] : [...giu(a, j), ...giu(j, b)]; }; return [0, ...giu(0, P.length - 1)].map((i) => `${+P[i][0].toFixed(2)}L ${+P[i][1].toFixed(4)}`).join(", "); };
// ===== window-resize-x: cán tấm cao su =====
const CHOP = [6.3333, 12], HO = 2; // khe lúc nghỉ giữa chóp và vách
/** Dáng q = [e, c, b, v]: mỗi bên rộng thêm e, mỗi phía cao thêm c, hai vách vồng ra b, trên dưới thắt vào v. */
const hop = (no) => ([e, c, b, v]) => duongHop(no)([-v, b, -v, b, 1.3333 + e, c - 0.6667]);
/** mui: chóp đi ra; rong, cao, vong, eo: mốc của tấm, cao, eo là số: cao thêm bằng mấy phần bề rộng thêm (âm: kéo ra thì bẹt), trên dưới thắt vào bằng mấy phần độ bẹt (vách tự lùi thêm khi bị mũi tì tới, khe giữ `khe`); bac: các nấc của bề rộng (gần 0 thì mau, để lúc lắng không giật), nac: nấc của vách vồng; ti: tính mấy phần độ vồng khi đo khe (vách vồng nhiều thì hai đầu cánh gần vách hơn chóp); h: cả khối. */
export const canCaoSu = (dur, { mui, rong, cao, vong, eo, cup, h, khe = 0.65, ti = 1, nac = 0.2, bac = [0, 0.4, 0.8, 1.15] }) => {
  const [M, E, B] = [mui, rong, vong].map((m) => doc("tx", m, dur)), muc = (x) => bac.reduce((m, v) => (Math.abs(v - Math.abs(x)) < Math.abs(m - Math.abs(x)) ? v : m), 0) * (x < 0 ? -1 : 1) + 0;
  const F = dangNe(dur, "v", (t) => { const e = muc(E(t)), c = +(cao * e).toFixed(2) + 0; return [e, c, Math.round(B(t) / nac) * nac, +(eo * Math.max(0, -c)).toFixed(2)]; }, [0.01, 0.01, 0.01, 0.01], { up: "hop", tranh: h ? Object.values(h) : [] });
  // Dáng đi theo nấc, phần lệch còn lại bù bằng co giãn (nhiều nhất khoảng 6%) nên cỡ cửa sổ chạy mượt ở mọi tần số.
  const KHUC = F.hinh.flatMap(([n, q]) => { const o = F.bp[n].op?.split(", ").map((x) => x.split("L ").map(Number)) ?? [[0, 1]], R = []; let t0 = o[0][1] ? 0 : null; o.forEach(([t, v], i) => { if (i && v && !o[i - 1][1]) t0 = t; if (i && !v && o[i - 1][1]) { R.push([t0, o[i - 1][0], q]); t0 = null; } }); if (t0 !== null) R.push([t0, dur, q]); return R; }).sort((x, y) => x[0] - y[0]);
  const co = (f) => luoc(KHUC.flatMap(([a, b, q]) => { const k = Math.max(1, Math.round((b - a) / 16)); return Array.from({ length: k + 1 }, (_, i) => a + ((b - a) * i) / k).map((t) => [t, t <= 0 || t >= dur ? 1 : f(t, q)]); }), 0.002);
  const hopCo = { o: "12 12", sx: co((t, [e, , b]) => (9.6667 + Math.max(E(t), M(t) - HO + khe - ti * B(t)) + B(t) / 2) / (9.6667 + e + b / 2)), sy: co((t, [, c]) => (7.6667 + cao * E(t)) / (7.6667 + c)) };
  const ten = (c) => veHaiDau(CHOP, (p, d) => net(p, d, c)), lo = veHaiDau(CHOP, (p, d) => netDen(p, d));
  return {
    spec: spec(dur, { ...(h ? { root: { o: "12 12", ...h } } : {}), hop: hopCo, ...F.bp, ...haiDau(dur, CHOP, { trai: M, phai: M, cup }) }, { tron: true }),
    ve: { outline: lopDang(F, hop(0), "net") + ten(2), "outline-duo": mo(0.3, lopDang(F, hop(0), "mang", 2)) + lopDang(F, hop(0), "net") + ten(1), fill: khoet(lo, lopDang(F, hop(1), "mang")), "fill-duo": mo(0.4, lopDang(F, hop(1), "mang", 2)) + ten(1) },
  };
};
export default {
  y: "Cán tấm cao su: hai mũi tên chụm vào lấy đà rồi thúc ra tì vào hai vách, vách vồng lên chịu một nhịp, rồi chạy theo tay đẩy, cửa sổ bị kéo bè ngang nên bẹt hẳn xuống, hai mép trên dưới thắt lại, buông ra thì tấm co phắt về cao hơn một chút rồi yên",
  ...canCaoSu(900, {
    mui: "130S -.85, 175L -.85, 275O 1.75, 400S 2.5, 510L 2.5, 690S -.35, 830S 0", rong: "255L 0, 405S 1.15, 515L 1.15, 680S -.5, 830S 0", vong: "185L 0, 235O .6, 270L .6, 385S 0",
    cao: -1.8, eo: 0.14, cup: "175L 0, 275O -7, 400S 6, 510L 6, 690S 0",
  }),
};
