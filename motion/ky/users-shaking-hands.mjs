import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
// Người bên phải là bóng gương của người bên trái qua x = 12. Lúc chạy mỗi người tách thành thân, cánh tay trên (vai tới khuỷu), cẳng tay (khuỷu tới bàn tay).
const f4 = (v) => +v.toFixed(4);
const guong = (d) => { const s = d.replace(/([MLC])([^A-Z]*)|([HV])([^A-Z]*)/g, (m, c, n, h, v) => { if (h) return h === "H" ? `H${f4(24 - +v)}` : m; const a = n.match(/-?[\d.]+/g).map(Number); return c + a.map((x, i) => (i % 2 ? x : f4(24 - x))).join(" "); }); return s; };
const DAU = "M5 7C6.2887 7 7.3333 5.9553 7.3333 4.6667C7.3333 3.378 6.2887 2.3333 5 2.3333C3.7113 2.3333 2.6667 3.378 2.6667 4.6667C2.6667 5.9553 3.7113 7 5 7Z", DAUT = "M5 7.334C6.472 7.334 7.6667 6.1393 7.6667 4.6673C7.6667 3.1953 6.472 2.0007 5 2.0007C3.528 2.0007 2.3333 3.1953 2.3333 4.6673C2.3333 6.1393 3.528 7.334 5 7.334Z";
const THAN = "M7.6667 17V19C7.6667 19.736 7.0693 20.3333 6.3333 20.3333H3.6667C2.9307 20.3333 2.3333 19.736 2.3333 19V13C2.3333 11.5267 3.5267 10.3333 5 10.3333", TAY = "C6.4733 10.3333 7.188 11.2133 7.812 12.6453", CANG = "C8.376 13.9373 9.528 14.52 10.4267 14.784";
const NGUOI = THAN + TAY + CANG, T1 = "M5 10.3333" + TAY, T2 = "M7.812 12.6453" + CANG;
const NGUOIT = "M5 9.3333C7.1667 9.3333 8.1 10.8053 8.7293 12.2467C9.0613 13.0067 9.7267 13.5373 10.708 13.8253C11.2373 13.98 11.5413 14.536 11.3867 15.0667C11.232 15.5973 10.68 15.9 10.1453 15.7453C9.5973 15.584 9.1519 15.4027 8.6667 15.0893C8.1814 14.776 7.1568 13.8253 7.1568 13.8253L7.271 14.3008C7.4519 15.0533 7.9655 15.6825 8.6667 16.0104V19.0013C8.6667 20.288 7.62 21.3347 6.3333 21.3347H3.6667C2.38 21.3347 1.3333 20.288 1.3333 19.0013V13.0013C1.3333 10.9787 2.9787 9.3333 5 9.3333Z";
const THANT = "M5 9.3333C2.9787 9.3333 1.3333 10.9787 1.3333 13.0013V19.0013C1.3333 20.288 2.38 21.3347 3.6667 21.3347H6.3333C7.62 21.3347 8.6667 20.288 8.6667 19.0013V16.0104C7.9655 15.6825 7.4519 15.0533 7.271 14.3008L7.1568 13.8253C7.5 12.2 7.2 9.3333 5 9.3333Z";
export const DUR = 1000;
const RAD = Math.PI / 180, CHAN = [5, 20.3333], VAI = [5, 10.3333], KHUYU = [7.812, 12.6453], BAN = [10.4267, 14.784];
const kc = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), huong = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
const L1 = kc(VAI, KHUYU), L2 = kc(KHUYU, BAN);
/** Bắt tay: hai bàn tay (tay: cao thấp, sat: nhích vào giữa) đi cùng nhau, khuỷu tay tự gập theo khoảng cách từ vai tới bàn tay. nga: người ngả (dương là chúi vào giữa), nhun: người lên xuống; dau: đầu gật thêm so với thân. */
export const batTay = ({ tay, sat, nga, nhun, lui = "1L 0", dauX, dauY }) => {
  const [H, X, R, N, U, DX, DY] = [["ty", tay], ["tx", sat], ["r", nga], ["ty", nhun], ["tx", lui], ["tx", dauX], ["ty", dauY]].map(([k, m]) => doc(k, m, DUR));
  const nguoi = (p, t) => { const a = R(t) * RAD, dx = p[0] - CHAN[0], dy = p[1] - CHAN[1]; return [CHAN[0] + dx * Math.cos(a) - dy * Math.sin(a) + U(t), CHAN[1] + dx * Math.sin(a) + dy * Math.cos(a) + N(t)]; };
  const canhTay = (t) => {
    const v = nguoi(VAI, t), b = [BAN[0] + X(t), BAN[1] + H(t)], d = Math.min(kc(v, b), L1 + L2 - 1e-4), g = huong(v, b), a = Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d));
    // Khuỷu luôn gập về phía dưới như hình gốc.
    const k = [v[0] + L1 * Math.cos(g + a), v[1] + L1 * Math.sin(g + a)];
    return { v, k, r1: (g + a - huong(VAI, KHUYU)) / RAD, r2: (huong(k, b) - huong(KHUYU, BAN)) / RAD };
  };
  const hai = (ten, [x, y], f) => ({ [`${ten}1`]: khung(DUR, `${x} ${y}`, undefined, f), [`${ten}2`]: khung(DUR, `${24 - x} ${y}`, undefined, (t) => { const o = f(t); return { ...o, tx: -o.tx, r: -o.r }; }) });
  const DONG = `0L 0, 1L 1, ${DUR - 3}L 1, ${DUR - 2}L 0`, hien = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { ...v, op: DONG }]));
  return spec(DUR, {
    yen: { o: "12 12", op: `0L 1, 1L 0, ${DUR - 3}L 0, ${DUR - 2}L 1` },
    ...hien({
      ...hai("than", CHAN, (t) => ({ tx: U(t), ty: N(t), r: R(t) })),
      ...hai("tay", VAI, (t) => { const { v, r1 } = canhTay(t); return { tx: v[0] - VAI[0], ty: v[1] - VAI[1], r: r1 }; }),
      ...hai("cang", KHUYU, (t) => { const { k, r2 } = canhTay(t); return { tx: k[0] - KHUYU[0], ty: k[1] - KHUYU[1], r: r2 }; }),
    }),
    ...hai("dau", [5, 4.6667], (t) => { const p = nguoi([5, 4.6667], t); return { tx: p[0] - 5 + DX(t), ty: p[1] - 4.6667 + DY(t), r: 0 }; }),
  }, { tron: true });
};
const nguoiNet = (c2) => [1, 2].map((i) => { const g = i === 1 ? (d) => d : guong, c = i === 1 ? 1 : c2; return net("yen", g(NGUOI), c) + net(`than${i}`, g(THAN), c, AN) + net(`tay${i}`, g(T1), c, AN) + net(`cang${i}`, g(T2), c, AN); }).join("");
const nguoiTo = (c, i) => { const g = i === 1 ? (d) => d : guong; return mang("yen", g(NGUOIT), c) + mang(`than${i}`, g(THANT), c, AN) + net(`tay${i}`, g(T1), c, AN) + net(`cang${i}`, g(T2), c, AN); };
export default {
  y: "Hai người bắt tay thật chặt: hai bàn tay nhấc lên rồi giật mạnh xuống, lắc trả lên một cái nhẹ hơn, khuỷu tay gập duỗi, hai người chúi và nhún theo nhịp tay, đầu gật trễ",
  spec: batTay({
    tay: "170O -1.7, 215L -1.7, 390S 1.9, 550S -1.5, 700S .5, 850G 0", sat: "150O .15, 850L .15, 960G 0",
    nga: "180O -3, 225L -3, 405S 4.2, 570S -2.5, 740S 1, 880G 0", nhun: "180O -.5, 225L -.5, 400S 1.8, 565S -.5, 740S .15, 880G 0",
    dauX: "215L 0, 450S .3, 620S -.2, 780G 0", dauY: "240L 0, 455S .45, 620S -.1, 780G 0",
  }),
  ve: {
    outline: nguoiNet(2) + net("dau1", DAU) + net("dau2", guong(DAU), 2),
    "outline-duo": mang("dau1", DAU, 2, 'opacity=".3"') + mang("dau2", guong(DAU), 2, 'opacity=".3"') + net("dau1", DAU) + nguoiNet(1) + net("dau2", guong(DAU)),
    fill: nguoiTo(1, 1) + nguoiTo(2, 2) + mang("dau2", guong(DAUT), 2) + mang("dau1", DAUT),
    "fill-duo": mo(0.4, nguoiTo(2, 1), nguoiTo(2, 2)) + mang("dau2", guong(DAUT)) + mang("dau1", DAUT),
  },
};
