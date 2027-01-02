// Chồng lớp dùng chung cho họ nhân đôi (clone*, copies*, duplicate*, circle-copy*).
// Lớp sau là MỘT hình đủ, bị khoét bằng chính lớp trước đang động (mặt nạ mang cùng data-part), nên lớp nào dời, xoay, nén tới đâu
// thì chỗ bị che, chỗ lộ ra và khe 2 đơn vị ở Fill đúng tới đó ở mọi tần số màn hình; không nấc, không lấy mẫu, mỗi lớp chỉ tốn một nét.
//
//   const T = to("truoc", 3, 3), S = to("sau", 7.6667, 7.6667);      // tờ bo góc theo TIM NÉT: x, y, rộng, cao, góc (mặc định 13,3333 và 2,6667)
//   vong("truoc", cx, cy, r);  hinh("truoc", (e) => d)                // vòng tròn; hình bất kỳ: d của mép nới ra e đơn vị từ tim nét
//   ve: chong([T, S], { khe: 2 })                                     // xếp từ TRƯỚC ra SAU, bao nhiêu lớp cũng được
//     khe: khe ở Fill quanh mỗi lớp trước (clone, clone-2, clone-plus-2, clone-xmark-2: 2). Bỏ trống: Fill giữ lớp sau là nét.
//     mau: độ mờ từng lớp ở Fill Duo, [0.4, 1] là mặc định (lớp trước nhạt); copies* ba độ đậm thì ghi [1, 0.4, 0.2]...
//     tren: { outline, "outline-duo", fill, "fill-duo" }: phần vẽ thêm trên cùng (dấu cộng, gạch chéo).
//     lo: chuỗi SVG màu đen khoét vào lớp trước ở Fill (dấu cộng trắng), như RANH ở clone-plus.mjs.
//   sauLop(truoc, no, than, id): chỉ phần khoét, khi tự ghép lấy. no = 0 tim nét (hai bản viền), 1 mép tô, 1 + khe (Fill).
//   giao(a, b, no, html, id): phần html nằm trong CẢ hai lớp a, b (phần giao của circles).
// Hợp khi đầu nét của lớp sau chạm thẳng vào cạnh lớp trước: clone*, copies-3, -4, -5, copy-2 (đã thử hình nghỉ: clone-2, copies-4 khớp cả 4 style).
// KHÔNG hợp cho bản viền của circle-copy*, duplicate*: ở đó lớp sau dừng hở cách lớp trước, đầu tròn; giữ nét gốc và hai nét nối dài như
// circle-copy-plus.mjs, chỉ dùng sauLop cho Fill Duo.
// spec: mỗi lớp là một bộ phận thường, động gì cũng được (tx, ty, r, sx, sy). Chỗ cần canh ở bản viền: cạnh hai tờ chạy song song mà tim cách nhau
// dưới 2,7 là dính thành nét đôi: hoặc trùng hẳn (giấu), hoặc lướt qua nhanh, hoặc cho lớp sau nghiêng.
import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
const s4 = (n) => +n.toFixed(4);
/** d của tờ bo góc, tim nét x y rộng cao góc, nới ra e. */
export const dTo = (x, y, w = 13.3333, h = w, r = 2.6667) => (e = 0) => { const R = s4(r + e), c = (a, b) => `a${R} ${R} 0 0 1 ${s4(a * R)} ${s4(b * R)}`; return `M${s4(x + r)} ${s4(y - e)}h${s4(w - 2 * r)}${c(1, 1)}v${s4(h - 2 * r)}${c(-1, 1)}h${s4(2 * r - w)}${c(-1, -1)}v${s4(2 * r - h)}${c(1, -1)}Z`; };
export const dVong = (x, y, r) => (e = 0) => { const R = s4(r + e); return `M${x} ${s4(y - R)}a${R} ${R} 0 1 1 0 ${s4(2 * R)}a${R} ${R} 0 1 1 0 ${s4(-2 * R)}Z`; };
export const hinh = (part, d) => ({ net: (c) => net(part, d(0), c), to: (e, c) => mang(part, d(e), c), den: (e) => den(part, d(e)) });
export const to = (part, ...k) => hinh(part, dTo(...k));
export const vong = (part, ...k) => hinh(part, dVong(...k));
export const sauLop = (truoc, no, than, id) => khoet(truoc.map((l) => l.den(no)).join(""), than, id);
export const giao = (a, b, no, html, id) => `<mask id="ID${id}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">${a.den(no).replaceAll("#000", "#fff")}</mask><mask id="ID${id}2" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">${b.den(no).replaceAll("#000", "#fff")}</mask><g data-lop="" mask="url(#ID${id})"><g data-lop="" mask="url(#ID${id}2)">${html}</g></g>`;
export const chong = (lop, { khe, mau = [0.4, 1], tren = {}, lo } = {}) => {
  const [dau] = lop, sau = (f) => lop.slice(1).map((l, i) => f(l, lop.slice(0, i + 1), i + 1)).reverse().join("");
  const vien = (c) => sau((l, t, i) => sauLop(t, 0, l.net(c), "v" + i)), k = (s) => tren[s] ?? "", m = (i) => mau[i] ?? mau.at(-1);
  return {
    outline: vien(2) + dau.net(1) + k("outline"),
    "outline-duo": mo(0.3, dau.to(0, 2)) + vien(1) + dau.net(1) + k("outline-duo"),
    fill: sau((l, t, i) => (khe === undefined ? sauLop(t, 0, l.net(2), "v" + i) : sauLop(t, 1 + khe, l.to(1, 2), "f" + i))) + (lo ? khoet(lo, dau.to(1, 1), "l") : dau.to(1, 1)) + k("fill"),
    "fill-duo": sau((l, t, i) => sauLop(t, 1, m(i) < 1 ? mo(m(i), l.to(1, 2)) : l.to(1, 1), "d" + i)) + (m(0) < 1 ? mo(m(0), dau.to(1, 2)) : dau.to(1, 1)) + k("fill-duo"),
  };
};
export default {
  y: "Bắt chước: tờ trước nhún rồi nhảy gọn một cái, tờ sau rướn cổ nhìn theo rồi nhảy y hệt nhưng trễ một nhịp, đáp vụng nên lảo đảo ngả nghiêng mới đứng yên",
  spec: spec(1000, {
    truoc: { o: "9.6667 17.3333", ty: "110L 0, 250O -1.8, 280L -1.8, 390F 0, 500L 0, 590O -.5, 640L -.5, 720F 0", tx: "440L 0, 590O -1, 680L -1, 860G 0", sy: "110O .87, 210G 1, 390L 1, 440O .9, 560G 1", sx: "110O 1.03, 210G 1, 390L 1, 440O 1.03, 560G 1" },
    sau: { o: "10 22", ty: "430L 0, 580O -1.8, 610L -1.8, 715F 0, 780O -.15, 940G 0", tx: "430L 0, 580O 1.2, 715F .8, 940G 0", sy: "330L 1, 430G .84, 530G 1.02, 590G 1, 715L 1, 765O .9, 860G 1", r: "110L 0, 260O -4, 430G 0, 610L 0, 715F -8, 810G 4, 900G -1.5, 980G 0" },
  }),
  ve: chong([to("truoc", 3, 3), to("sau", 7.6667, 7.6667)], { khe: 2 }),
};
