import { spec, track, net, mang, khoet, den } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { KHOI, KHOID } from "./message.mjs";
// Cán mũi tên uốn được: nhiều khúc ngắn nối nhau trên một cung tròn mọc ra từ lưng bong bóng, nên cán cong tới đâu nét vẫn liền và dày 2.
// Khúc vẽ không dài hơn khoảng cách hẹp nhất giữa hai khúc và khúc cuối dứt đúng mũi, nên không khúc nào lòi ra khỏi cung hay khỏi mũi nhọn.
const N = 14, KHUC = 0.68, DO = Math.PI / 180, Y = 10.3333, so = (v) => +v.toFixed(4);
const DAU = "M10.6667 6.6667L14.3333 10.3333L10.6667 14";
/** Như khung, thêm một rung 0,016 đơn vị (mắt không thấy) để bộ máy giữ đủ mọi khung ở mọi mảnh: lược khung riêng từng mảnh thì các mảnh lệch nhau thành gợn. */
export const khungDu = (dur, o, up, f) => { const n = Math.round(dur * 0.06); return khung(dur, o, up, (t) => { const k = f(t), i = Math.round((t * n) / dur); return { ...k, tx: (k.tx ?? 0) + (i > 0 && i < n && i % 2 ? 0.016 : 0) }; }); };
const chuoi = (dur, x0, L, uon, dai, duoi) => {
  const U = track("r", uon, dur), D = track("tx", dai, dur);
  // Điểm cách gốc s trên cung dài L + dai, đầu cung quay u độ.
  const o = (t, s) => { const S = L + tai(D, t), g = tai(U, t) * DO, h = (g * s) / S; return Math.abs(g) < 1e-4 ? [s, 0, 0] : [(S / g) * Math.sin(h), (S / g) * (1 - Math.cos(h)), h / DO]; };
  const moi = (goc, f) => khungDu(dur, `${so(goc)} ${Y}`, "than", (t) => { const [x, y, r] = f(t); return { tx: x + x0 - goc, ty: y, r }; });
  return { ...Object.fromEntries(Array.from({ length: N }, (_, i) => [`${duoi}${i}`, moi(x0 + (i / (N - 1)) * (L - KHUC), (t) => { const S = L + tai(D, t), s = (i / (N - 1)) * (S - KHUC), [x, y] = o(t, s), [X, W] = o(t, s + KHUC); return [x, y, Math.atan2(W - y, X - x) / DO]; })])), [`mui${duoi}`]: moi(x0 + L, (t) => o(t, L + tai(D, t))) };
};
const X0 = 3.6667, XD = 4.2835, L = 14.3333 - X0, LD = 14.3333 - XD;
/** uon: đầu mũi tên quay bao nhiêu độ (dương là chúc xuống); dai: cán dài thêm mấy đơn vị; than: bong bóng quanh chóp đuôi. */
export const vungTen = (dur, { uon, dai, than }) => ({ than: { o: "7.6667 21.6667", ...than }, ...chuoi(dur, X0, L, uon, dai, "c"), ...chuoi(dur, XD, LD, uon, dai, "d") });
const khuc = (f, duoi = "c", x0 = X0, l = L) => Array.from({ length: N }, (_, i) => { const x = x0 + (i / (N - 1)) * (l - KHUC); return f(`${duoi}${i}`, `M${so(x)} ${Y}H${so(x + KHUC)}`); }).join("");
const lo = (p, d) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const VIEN = "M3.6667 10.3333C2.9307 10.3333 2.3333 10.9307 2.3333 11.6667V15C2.3333 16.4733 3.5267 17.6667 5 17.6667H7.6667V21.6667L12.6667 17.6667H19C20.4733 17.6667 21.6667 16.4733 21.6667 15V5.6667C21.6667 4.1933 20.4733 3 19 3H5C3.5267 3 2.3333 4.1933 2.3333 5.6667V6.3333";
const NEN = "M19 3H4.6667C3.1933 3 2 4.1947 2 5.6667V15C2 16.472 3.1933 17.6667 4.6667 17.6667H7.6667V21.6667L12.6667 17.6667H19C20.4733 17.6667 21.6667 16.472 21.6667 15V5.6667C21.6667 4.1947 20.4733 3 19 3Z";
// Bản Fill: miệng khuyết loe ở lưng đi theo thân.
const LOE = "M-4 8H1.3333c0 .736.5973 1.3333 1.3333 1.3333H4V11.3333H2.6667c-.736 0-1.3333.5973-1.3333 1.3333H-4Z";
const ten = (c) => khuc((p, d) => net(p, d)) + net("muic", DAU, c), DUR = 900;
export default {
  y: "Mũi tên rụt lại cuộn chúc đầu xuống, rồi vung một vòng cung từ dưới lên, vươn dài qua khỏi đường ngang mới chỉ thẳng sang phải, bong bóng ngả ra sau theo cú vung rồi đung đưa về",
  spec: spec(DUR, vungTen(DUR, {
    uon: "190S 35, 230L 35, 430S -23, 480L -23, 640G 7, 780G 0",
    dai: "190S -.7, 230L -.7, 430S 1.8, 480L 1.8, 640G -.5, 780G 0",
    than: { r: "60L 0, 210S 2.5, 260L 2.5, 460S -6, 510L -6, 690G 2, 850G 0", tx: "60L 0, 210S -.3, 260L -.3, 460S .5, 510L .5, 690G -.1, 850G 0" },
  }), { tron: true }),
  ve: {
    outline: net("than", VIEN) + ten(2),
    "outline-duo": mang("than", NEN, 2, 'opacity=".3"') + net("than", VIEN) + ten(1),
    fill: khoet(den("than", LOE) + khuc(lo) + lo("muic", DAU), mang("than", KHOI)),
    "fill-duo": mang("than", KHOID, 2, 'opacity=".4"') + khuc((p, d) => net(p, d), "d", XD, LD) + net("muid", DAU),
  },
};
