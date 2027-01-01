import { spec, net, mang, track, AN } from "./_dung.mjs";
import { tai } from "./file.mjs";
const NUT = "M12 18.3333C9.2547 18.3333 9.0507 16.212 9.3853 15.404C9.804 14.392 10.9907 13.4733 13.6253 13.708C17.3933 14.044 19.5773 19.5827 13 22.3333";
const VONG = "M3.0011 10.5533C3.0004 10.5909 3 10.6288 3 10.6667C3 14.9013 7.0293 18.3333 12 18.3333C16.9707 18.3333 21 14.9013 21 10.6667C21 6.432 16.9707 3 12 3C11.5461 3 11.1013 3.0316 10.6664 3.089";
const NUTF = "M13 23.3333C12.6093 23.3333 12.2387 23.1027 12.0773 22.7187C11.8653 22.2093 12.1053 21.624 12.6147 21.4107C15.104 20.3693 16.4387 18.7627 16.184 17.112C15.9867 15.836 14.8733 14.824 13.5373 14.704C11.8133 14.5507 10.6627 14.9347 10.3107 15.7853C10.2453 15.9427 10.22 16.4027 10.4533 16.7533C10.7733 17.2333 11.472 17.3333 12 17.3333C12.552 17.3333 13 17.7813 13 18.3333C13 18.8853 12.552 19.3333 12 19.3333C10.1587 19.3333 9.2387 18.5347 8.7907 17.864C8.1493 16.9027 8.1627 15.7427 8.4613 15.02C8.876 14.02 10.1107 12.3947 13.7133 12.712C15.9547 12.912 17.824 14.6333 18.16 16.8053C18.5653 19.4253 16.78 21.836 13.3853 23.2547C13.2587 23.308 13.1293 23.3333 13 23.3333Z";
const VONGF = "M10.5354 2.0976C11.011 2.0348 11.4997 2 12 2C17.3665 2 22 5.7353 22 10.6667C22 15.598 17.3665 19.3333 12 19.3333C6.6335 19.3333 2 15.598 2 10.6667C2 10.622 2.0005 10.5782 2.0012 10.5356C2.011 9.9834 2.4666 9.5437 3.0188 9.5535C3.571 9.5633 4.0107 10.0188 4.0009 10.571C4.0003 10.6036 4 10.6356 4 10.6667C4 14.2047 7.4252 17.3333 12 17.3333C16.5748 17.3333 20 14.2047 20 10.6667C20 7.1287 16.5748 4 12 4C11.5926 4 11.1916 4.0283 10.7974 4.0804C10.2499 4.1528 9.7473 3.7675 9.675 3.22C9.6027 2.6725 9.9879 2.17 10.5354 2.0976Z";
const NEN = "M12 18.3333C16.9705 18.3333 21 14.9008 21 10.6667C21 6.4325 16.9705 3 12 3C7.0294 3 3 6.4325 3 10.6667C3 14.9008 7.0294 18.3333 12 18.3333Z";
const LON = "M7.5427 3.9866L5.8587 3.4253L5.2973 1.7414C5.1147 1.1974 4.2147 1.1974 4.032 1.7414L3.4707 3.4253L1.7867 3.9866C1.5147 4.0773 1.3306 4.3319 1.3306 4.6186C1.3306 4.9053 1.5147 5.1599 1.7867 5.2506L3.4707 5.812L4.032 7.496C4.1227 7.768 4.3787 7.9519 4.6653 7.9519C4.952 7.9519 5.2067 7.768 5.2987 7.496L5.86 5.812L7.544 5.2506C7.816 5.1599 8 4.9053 8 4.6186C8 4.3319 7.8147 4.0773 7.5427 3.9866Z";
const NHO = "M12.992 7.3227L11.7307 6.9027L11.3093 5.64C11.1733 5.232 10.4973 5.232 10.3613 5.64L9.94 6.9027L8.6787 7.3227C8.4747 7.3907 8.336 7.5814 8.336 7.7974C8.336 8.0134 8.4747 8.204 8.6787 8.272L9.94 8.692L10.3613 9.9547C10.4293 10.1587 10.62 10.296 10.8347 10.296C11.0493 10.296 11.2413 10.1573 11.308 9.9547L11.7293 8.692L12.9907 8.272C13.1947 8.204 13.3333 8.0134 13.3333 7.7974C13.3333 7.5814 13.196 7.3907 12.992 7.3227Z";
const CHAM = "M7 12C7.552 12 8 11.552 8 11C8 10.448 7.552 10 7 10C6.448 10 6 10.448 6 11C6 11.552 6.448 12 7 12Z";
// Vòng dây xoay nghiêng đi thì hẹp lại: mỗi bề hẹp một nấc vẽ sẵn nét dày 2, chỉ co giãn thêm chút ít giữa hai nấc, nên nét không bao giờ mảnh như sợi tóc.
// Hẹp nhất còn HEP bề rộng nên lúc nào cũng thấy lỗ vòng; nấc cuối (vong4) là nấc hẹp nhất soi gương, để lật mặt bằng cách đổi nấc chứ không co qua 0.
const HEP = 0.3, NAC = [1, 0.7, 0.48, 0.34], SOI = NAC.length, so = (n) => +n.toFixed(3);
const hep = (c) => VONG.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${so(12 + (x - 12) * c)} ${y}`);
// Lúc đổi nấc (đổi trong 0,6 ms) gần t nhất mà không trúng khung nào của màn 60 đến 240 Hz, cũng không sát mốc nào trong moc (bộ máy bỏ mốc cách mốc trước dưới 0,5 ms).
const ne = (t, moc) => { const ban = (u) => moc.some((x) => x > u - 0.6 && x < u + 1.2) || [60, 75, 90, 120, 144, 165, 240].some((f) => { const b = 1000 / f, d = (u + 0.3) % b, le = f === 60 ? 0.9 : 0.4; return Math.min(d, b - d) < le; }); for (let k = 0; ; k++) for (const u of [t - k * 0.1, t + k * 0.1]) if (!ban(+u.toFixed(1))) return +u.toFixed(1); };
/** Dãy mốc thẳng qua các điểm (T, V), bỏ mốc thừa; gon: của một hàm theo khung hình. */
const thang = (T, V, sai) => { const G = [0], c = (a, b) => { let m = 0, x = sai; for (let i = a + 1; i < b; i++) { const e = Math.abs(V[i] - V[a] - ((V[b] - V[a]) * (T[i] - T[a])) / (T[b] - T[a])); if (e > x) { x = e; m = i; } } if (m) { c(a, m); c(m, b); } else G.push(b); }; c(0, T.length - 1); return G.map((i) => `${so(T[i])}L ${so(V[i])}`).join(", "); };
const gon = (f, dur, sai) => { const n = Math.round(dur * 0.06), T = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n); return thang(T, T.map(f), sai); };
/** Vòng dây xoay tít quanh trục đứng đi qua nút buộc (12, 18,33), nút nằm đúng trên trục nên dây không rời. goc: góc xoay (360 là trọn vòng); siet: cỡ vòng; nga: cả vòng ngả quanh nút; duoi: đuôi dây ngả quanh nút; tx, ty: cả sợi dây dời; loe: { lon, nho, cham } [lúc, cỡ] từng đốm bật ra, xa: đốm toả ra khỏi tâm vòng; đốm đi theo độ ngả của vòng. Đốm tắt trước khi vòng xoay tới, loé lại sau cú siết. */
export const xoay = (dur, { goc, siet, nga, duoi, tx = "0L 0", ty = "0L 0", tat = 140, loe, xa = 0 }) => {
  const o = "12 18.3333", G = track("r", goc, dur), S = track("s", siet, dur), D = { r: nga, tx, ty }, n = Math.round(dur * 0.06), cos = (t) => Math.cos((tai(G, t) * Math.PI) / 180);
  // Bề rộng vòng theo khung hình, thẳng giữa hai khung; nền và mọi nấc cùng lấy từ đây nên luôn khớp nhau.
  const B = Array.from({ length: n + 1 }, (_, i) => { const t = (dur * i) / n; return tai(S, t) * Math.hypot(HEP, Math.sqrt(1 - HEP * HEP) * cos(t)); });
  const be = (t) => { const x = Math.min(n - 1e-9, (t * n) / dur), i = Math.floor(x); return B[i] + (B[i + 1] - B[i]) * (x - i); };
  const nac = (t) => { const c = be(t) / tai(S, t), i = NAC.findIndex((v, k) => k === SOI - 1 || c > Math.sqrt(v * NAC[k + 1])); return i === SOI - 1 && cos(t) < 0 ? SOI : i; };
  const moc = [D.r, tx, ty].flatMap((x) => track("r", x, dur).map((k) => k[0]));
  const doan = [{ m: 0, t: 0, d: 1 }]; for (let t = 0.5; t < dur; t += 0.5) { const m = nac(t); if (m !== doan.at(-1).m) doan.push({ m, t: ne(t, moc), d: m === SOI || cos(t) > 0 ? 1 : -1 }); }
  doan.forEach((d, i) => { d.het = doan[i + 1]?.t ?? dur; });
  const op = (m) => [m ? "0L 0" : "", ...doan.map((d) => (d.m !== m ? "" : `${d.t ? `${d.t}L 0, ${so(d.t + 0.6)}L 1` : "0L 1"}${d.het < dur ? `, ${so(d.het - 1)}L 1, ${so(d.het - 0.4)}L 0` : ""}`))].filter(Boolean).join(", ");
  // Nấc chỉ đổi mặt lúc đang ẩn, ngay trước lần hiện sau (1,5 ms).
  const rong = (m) => doan.filter((d) => d.m === m).map((d, i, L) => { const a = d.t, b = d.het < dur ? so(d.het + 0.6) : dur, v = NAC[Math.min(m, SOI - 1)], T = [a, ...B.map((_, i) => so((dur * i) / n)).filter((t) => t > a && t < b), b], V = T.map((t) => (d.d * be(t)) / v); return thang(T, V, 0.003) + (L[i + 1] && L[i + 1].d !== d.d ? `, ${so(L[i + 1].t - 1.5)}L ${so(V.at(-1))}` : ""); }).join(", ");
  const cao = gon((t) => tai(S, t), dur, 0.0015);
  const dom = (k, x, y) => {
    const [t, to] = loe[k], dx = k === "nho" ? 0 : (x - 12) / 9, dy = k === "nho" ? 0.6 : (y - 10) / 9, C = track("s", `30L 1, ${tat}S .1, ${t}L .1, ${t + 130}G ${to}, ${t + 160}L ${to}, ${t + 270}G .96, ${t + 350}G 1`, dur), X = track("tx", tx, dur), Y = track("ty", ty, dur), q = (u) => (xa * Math.max(0, tai(C, u) - 1)) / (to - 1), N = track("r", nga, dur), vx = x - 12, vy = y - 18.3333, g = (u) => (tai(N, u) * Math.PI) / 180;
    return { o: `${x} ${y}`, s: gon((u) => tai(C, u), dur, 0.004), r: `30L 0, ${tat}S -30, ${t}L -10, ${t + 220}S 97, ${t + 330}G 90`, tx: gon((u) => tai(X, u) + q(u) * dx + vx * (Math.cos(g(u)) - 1) - vy * Math.sin(g(u)), dur, 0.012), ty: gon((u) => tai(Y, u) + q(u) * dy + vx * Math.sin(g(u)) + vy * (Math.cos(g(u)) - 1), dur, 0.012), op: `0L 1, ${tat - 1}L 1, ${tat}L 0, ${t}L 0, ${t + 1}L 1`, deu: 90 };
  };
  return {
    nen: { o, sx: gon(be, dur, 0.003), sy: cao, ...D },
    ...Object.fromEntries([...NAC, 0].map((_, m) => [`vong${m}`, { o, sx: rong(m), sy: cao, ...D, op: op(m) }])),
    nut: { o, r: duoi, s: cao, tx, ty }, lon: dom("lon", 4.6653, 4.6186), nho: dom("nho", 10.8347, 7.7974), cham: dom("cham", 7, 11),
  };
};
const doms = (c, them = "") => mang("lon", LON, c, them) + mang("nho", NHO, c, them) + mang("cham", CHAM, c, them), hepDan = [...NAC.slice(1), -NAC.at(-1)].map((c, i) => net(`vong${i + 1}`, hep(c), 1, AN)).join(""), day = net("vong0", VONG) + hepDan + net("nut", NUT), dayF = mang("vong0", VONGF) + hepDan + mang("nut", NUTF);
const DUR = 1000;
export default {
  y: "Các đốm vụt tắt, vòng thòng lọng ngả lấy đà rồi xoay tít trọn một vòng quanh nút buộc, siết phập lại, đúng lúc đó các đốm loé bùng ra, rồi vòng dây nới về",
  spec: spec(DUR, xoay(DUR, {
    goc: "60L 0, 170S -28, 200L -28, 550S 360", siet: "60L 1, 170S .94, 200L .94, 340S 1, 505L 1, 575F .84, 610L .84, 730G 1.02, 870G 1",
    nga: "170S -5, 200L -5, 370S 4, 540S -2, 625L -2, 780G 0", duoi: "170S -1, 205L -1, 385S 9, 555S 1, 625L 1, 760S -1, 870G 0",
    loe: { lon: [575, 1.2], nho: [600, 1.15], cham: [625, 1.2] }, xa: 0.3,
  }), { tron: true }),
  ve: {
    outline: day + doms(2),
    "outline-duo": mang("nen", NEN, 2, 'opacity=".3"') + day + doms(1),
    fill: dayF + doms(2),
    "fill-duo": doms(2, 'opacity=".4"') + dayF,
  },
};
