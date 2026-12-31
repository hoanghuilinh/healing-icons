import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { netDen } from "./file.mjs";
// Nút là miếng cao su: bốn góc bo giữ nguyên hình, chỉ các cạnh thẳng dài ngắn, nên bẹp xuống mà nét không đổi độ dày.
// Các mảnh giáp nhau đúng chỗ hết góc bo; phần chồng để không hở sọc lùi vào 0,08 cho mép không bị đậm hai lần (chỉ 0,1 ở đúng mối nối là chồng cả bề rộng).
const CONG = "M17 13.6667V20.3333M20.3333 17H13.6667";
const cung = (n, d, moi, c) => net(n, d, c).replace('linecap="round"', 'linecap="butt"') + mang(n, moi, c);
const vien = (c) => [
  cung("tt", "M2.3333 9.6667C2.3333 8.1947 3.5267 7 5 7", "M1.4133 8.95H3.2533V10.7H1.4133ZM4.28 6.08H6V7.92H4.28Z", c), cung("tp", "M19 7C20.4733 7 21.6667 8.1947 21.6667 9.6667", "M20.7467 8.95H22.5867V10.4H20.7467ZM18 6.08H19.72V7.92H18Z", c), cung("dt", "M2.3333 14.3333C2.3333 15.8053 3.5267 17 5 17", "M1.4133 13.3H3.2533V15.05H1.4133ZM4.28 16.08H6V17.92H4.28Z", c),
  mang("tren", "M4.9 6H19.1V8H4.9Z", c), mang("trai", "M1.3333 9.5667H3.3333V14.4333H1.3333Z", c), mang("phai", "M20.6667 9.5667H22.6667V12.4H20.6667Z", c), mang("dau2", "M20.6667 12.3V13.2435a1 1 0 0 0 2 0V12.3H22.5867V11.4H20.7467V12.3Z", c), mang("chan", "M4.9 16H8.8V18H4.9Z", c), mang("dau1", "M8.7 16H9.6667a1 1 0 0 1 0 2H8.7V17.92H7.6V16.08H8.7Z", c),
].join("");
// Mảng đặc: v = 0 theo tim nét (lớp nhạt Outline Duo), v = 1 theo mép ngoài (hai bản Fill).
const goc = (n, v, gx, gy) => {
  const K = (2.6667 + v) * 0.4476, X = (x) => +(gx ? 24 - x : x).toFixed(4), Y = (y) => +(gy ? 24 - y : y).toFixed(4), x0 = 2.3333 - v, y0 = 7 - v;
  return [n, `M${X(x0 + 0.08)} ${Y(11.5)}V${Y(9.6667)}H${X(x0)}C${X(x0)} ${Y(y0 + K)} ${X(x0 + K)} ${Y(y0)} ${X(5)} ${Y(y0)}V${Y(y0 + 0.08)}H${X(8)}V${Y(11.5)}Z`];
};
const dac = (v, c) => [goc("tt", v, 0, 0), goc("tp", v, 1, 0), goc("dt", v, 0, 1), goc("dp", v, 1, 1), ["tren", `M4.9 ${7 - v}H19.1V13H4.9Z`], ["duoi", `M4.9 11H19.1V${17 + v}H4.9Z`], ["giua", `M${2.3333 - v} 9.5667H${21.6667 + v}V14.4333H${2.3333 - v}Z`]].map(([n, d]) => mang(n, d, c)).join("");
/** Nút cao su: tren, day là độ dời mép trên và mép dưới (dương là xuống), phinh là mỗi bên phình ra bao nhiêu; dau là dấu cộng. Hai đầu nét viền luôn dừng cách dấu cộng đúng như hình nghỉ. */
export const nut = (dur, { tren, day, phinh, dau }) => {
  const T = doc("ty", tren, dur), B = doc("ty", day, dur), W = doc("tx", phinh, dur), D = Object.fromEntries([["tx", 0], ["ty", 0], ["r", 0], ["s", 1]].map(([k, v]) => [k, dau[k] ? doc(k, dau[k], dur) : () => v]));
  const cach = (t, x, y) => { const s = D.s(t), a = (D.r(t) * Math.PI) / 180, u = x - 17 - D.tx(t), v = y - 17 - D.ty(t), p = Math.abs(u * Math.cos(a) + v * Math.sin(a)), q = Math.abs(v * Math.cos(a) - u * Math.sin(a)), l = 3.3333 * s; return Math.min(Math.hypot(Math.max(0, p - l), q), Math.hypot(Math.max(0, q - l), p)) - 3 * s; };
  const cham = (f, a, b) => { for (let v = a; v < b; v += 0.02) if (f(v) < 0) { let l = v - 0.02, h = v; for (let i = 0; i < 20; i++) { const m = (l + h) / 2; if (f(m) < 0) h = m; else l = m; } return h; } return b; };
  const mepP = (t) => cham((y) => cach(t, 21.6667 + W(t), y), 7, 17), mepD = (t) => cham((x) => cach(t, x, 17 + B(t)), 5, 14), p0 = mepP(0), d0 = mepD(0);
  // Đầu nét bên phải mọc ra từ từ (nhiều nhất 1,7 đơn vị mỗi khung hình), rút thì sớm hơn dấu.
  const dai = (t) => Math.max(2.6333 + mepP(Math.min(dur, Math.max(0, t))) - p0 - T(Math.min(dur, Math.max(0, t))), 0.03), e = (t) => Math.min(...[-3, -2, -1, 0, 1, 2, 3].map((k) => dai(t + k * 16.67) + 1.7 * Math.abs(k))) + T(t) - 2.6333, f = (t) => mepD(t) - d0;
  const am = (g) => (t) => -g(t), G = (g) => ghi(g, dur), dich = (x, y) => ({ o: "12 12", tx: G(x), ty: G(y) }), O = { tt: dich(am(W), T), tp: dich(W, T), dt: dich(am(W), B), dp: dich(W, B) };
  return {
    ...O, tren: { o: "12 7", sx: G((t) => 1 + W(t) / 7), ty: G(T) }, duoi: { o: "12 17", sx: G((t) => 1 + W(t) / 7), ty: G(B) },
    trai: { o: "12 9.6667", tx: G(am(W)), ty: G(T), sy: G((t) => 1 + (B(t) - T(t)) / 4.6667) }, giua: { o: "12 9.6667", sx: G((t) => 1 + W(t) / 10.6667), ty: G(T), sy: G((t) => 1 + (B(t) - T(t)) / 4.6667) },
    phai: { o: "12 9.6667", tx: G(W), ty: G(T), sy: G((t) => Math.max(0.2, 1 + (e(t) - T(t)) / 2.6333)) }, dau2: dich(W, e),
    chan: { o: "5 17", tx: G(am(W)), ty: G(B), sx: G((t) => 1 + (f(t) + W(t)) / 3.7) }, dau1: dich(f, B),
    dau: { o: "17 17", ...dau },
  };
};
const DUR = 860, cong = (c) => net("dau", CONG, c), KHOET = netDen("dau", CONG, 6);
export default {
  y: "Nút nhô nhẹ lên rồi bị ấn lún bẹp xuống, dấu cộng thu lại lún theo, giữ một nhịp như ngón tay đang đè, nhả ra thì nút bật phồng lên hất dấu cộng xoay một phần tư vòng bung to, rồi cả hai về chỗ",
  spec: spec(DUR, {
    ...nut(DUR, {
      tren: "110S -.9, 140L -.9, 230F 3.5, 310L 3.5, 420O -1.7, 460L -1.7, 610G .5, 750G 0",
      day: "110S -.4, 140L -.4, 230F 1.4, 310L 1.4, 420O -.6, 460L -.6, 610G .2, 750G 0",
      phinh: "110S -.25, 140L -.25, 230F .85, 310L .85, 420O -.5, 460L -.5, 610G .15, 750G 0",
      dau: { deu: "90", tx: "140L 0, 230F .85, 310L .85, 440O -.1, 620G 0", ty: "110S -.4, 140L -.4, 230F 1.4, 310L 1.4, 440O -.8, 475L -.8, 620G .2, 750G 0", s: "140L 1, 230F .87, 310L .87, 440O 1.16, 480L 1.16, 630G .96, 770G 1", r: "110S -10, 140L -10, 230F -20, 310L -20, 485S 98, 630G 88.5, 770G 90" },
    }),
  }, { tron: true }),
  ve: {
    outline: vien(1) + cong(2),
    // Khoét thêm phần dưới đầu nét bên phải, để lớp nhạt không lòi ra chỗ không có viền khi đầu nét rút lên.
    "outline-duo": khoet(KHOET + den("dau2", "M20.9 14.32H26V24H20.9Z"), mo(0.3, dac(0, 2))) + vien(1) + cong(1),
    fill: khoet(KHOET, dac(1, 1)) + cong(2),
    "fill-duo": khoet(KHOET, mo(0.4, dac(1, 2))) + cong(1),
  },
};
