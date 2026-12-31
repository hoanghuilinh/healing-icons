import { spec, net, mang, mo } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
// Mỗi người tách ở hông: chân nghiêng quanh mép bàn chân đang trụ, mình ngả bù quanh hông, đầu đi theo mình. Hai mảnh chung hai góc hông nên nét liền.
const DUR = 960, X1 = 5.8267, X2 = 18.1747, RAD = Math.PI / 180;
const doi = (d, dx) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${+(+x + dx).toFixed(4)} ${y}`);
const tron = (x, y, r) => `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`;
const CHAN = "M8.16 16.3333L7.8907 21.7333C7.8547 22.4427 7.2693 23 6.5587 23L5.0947 23C4.384 23 3.7987 22.4427 3.7627 21.7333L3.4933 16.3333", MINH = "M3.4933 16.3333L1.8187 15.8547C1.4587 15.752 1.2533 15.3707 1.3667 15.0133L2.9267 10.0747C3.0773 9.596 3.492 9.2427 3.9867 9.156C4.716 9.0293 5.3373 8.9987 5.8267 9.004C6.316 8.9987 6.9373 9.0293 7.6667 9.156C8.1613 9.2427 8.5747 9.596 8.7267 10.0747L10.2867 15.0133C10.4 15.3707 10.196 15.752 9.8347 15.8547L8.16 16.3333";
const CHANN = "M8.2 15L7.8907 21.7333C7.8547 22.4427 7.2693 23 6.5587 23L5.0947 23C4.384 23 3.7987 22.4427 3.7627 21.7333L3.45 15Z";
const CHANT = "M9.2 15.6L8.8891 21.7828C8.8251 23.0268 7.8025 24.0001 6.5585 24.0001L5.0945 24.0001C3.8505 24.0001 2.8278 23.0268 2.7638 21.7841L2.453 15.6Z";
const MINHT = "M9.4717 9.1239C9.2091 8.2866 8.5011 7.6719 7.6291 7.5212C6.2563 7.2825 5.3459 7.2904 4.0219 7.5211C3.1485 7.6718 2.4405 8.2865 2.1779 9.1238L.4132 14.7108C.2758 15.1441 .3198 15.6028 .5345 16.0028C.7492 16.4028 1.1078 16.6921 1.5438 16.8161L2.5291 17.0975L9.1238 17.0975L10.1091 16.8161C10.5438 16.6921 10.9025 16.4041 11.1185 16.0055C11.3331 15.6068 11.3771 15.1481 11.2411 14.7121L9.4717 9.1239Z";
const D = X2 - X1, DT = 12.3463;
/** Một người đứng chờ đổi chân. x: tim người; tre: khởi hành sau; hong: góc chân ngả theo từng mốc (dương là hông sang phải); nguoc: vai lệch bù bao nhiêu phần góc chân; hep: mình thu ngang khi đang lắc; xa: đứng dạt ra bao nhiêu khi đang lắc; dau: đầu lệch thêm. */
export const doiChan = (so, x, tre, { hong, nguoc, hep = 1, xa = 0, dau }) => {
  const [a0, a1, a2] = hong, tr = tre ? `${tre}L ` : "", M = [[120, "O", a0], [330, "S", a1], [415, "L", a1], [615, "S", a2], [690, "L", a2], [840, "S", 0]];
  const g = doc("r", (tre ? tr + "0, " : "") + M.map(([t, e, v]) => `${t + tre}${e} ${v}`).join(), DUR), mo_ = doc("tx", (tre ? tr + "0, " : "") + `${120 + tre}G 1, ${xa ? 790 : 690 + tre}L 1, ${xa ? 950 : 840 + tre}S 0`, DUR), LON = Math.max(...hong.map(Math.abs));
  // Mũi bàn chân đang trụ đứng yên trên đất, mép kia hơi nhấc. Chân và mình cùng góc xoay, cùng bề ngang, chỉ xiên ngược nhau, nên hai góc hông luôn khớp khít; bản tô có góc hông thấp hơn nên mình có bộ phận riêng (minht) xoay đúng ở góc đó.
  const f = (t) => {
    const g_ = g(t), m = mo_(t), r = g_ * 0.3, R = r * RAD, sx = 1 + (hep - 1) * m, k1 = -g_ * 0.75, k2 = g_ * (nguoc + 0.3), px = Math.sign(g_) * 1.35;
    const qua = (x, y, k) => { const X = x + y * Math.tan(k * RAD); return [X * Math.cos(R) - y * Math.sin(R), X * Math.sin(R) + y * Math.cos(R)]; };
    const tx = px - px * Math.cos(R) + xa * m, ty = -px * Math.sin(R), [a, b] = qua(0, -7.6667, k1), [a2, b2] = qua(0, -6.9025, k1), [c, d] = qua(0, -8.5, k2), n = -g_ * RAD * 0.6;
    return { tx, ty, r, sx, k1, k2, hx: tx + a, hy: ty + b + 7.6667, fx: tx + a2, fy: ty + b2 + 6.9025, cx: tx + a + c + 4.5 * Math.sin(n) - (g_ / LON) * dau, cy: ty + b + d - 4.5 * Math.cos(n) + 20.6667 + (0.16 * Math.abs(g_)) / LON };
  };
  return {
    [`chan${so}`]: khung(DUR, `${x} 24`, undefined, (t) => { const c = f(t); return { tx: c.tx, ty: c.ty, r: c.r, k: c.k1, sx: c.sx }; }),
    [`minh${so}`]: khung(DUR, `${x} 16.3333`, undefined, (t) => { const c = f(t); return { tx: c.hx, ty: c.hy, r: c.r, k: c.k2, sx: c.sx }; }),
    [`minht${so}`]: khung(DUR, `${x} 17.0975`, undefined, (t) => { const c = f(t); return { tx: c.fx, ty: c.fy, r: c.r, k: c.k2, sx: c.sx }; }),
    [`dau${so}`]: khung(DUR, `${x} 3.3333`, undefined, (t) => { const c = f(t); return { tx: c.cx, ty: c.cy }; }),
  };
};
// Bản nét gốc vẽ người trái hai lần chồng nhau: giữ đúng như vậy để rìa nét lúc nghỉ trùng khít.
const TRAI = (net("chan1", CHAN) + net("minh1", MINH) + net("dau1", tron(X1, 3.3333, 2.3333))).repeat(2);
export default {
  y: "Hai người đứng chờ lâu mỏi chân: đẩy hông sang trái dồn sức lên một chân, rồi đổi hông sang phải, vai và đầu ngả bù phía kia, người bên phải đổi theo chậm một nhịp",
  spec: spec(DUR, {
    // Giữ lùi 0,18 khỏi mép khung lúc động.
    root: { o: "12 12", s: "50O .985, 940L .985, 960L 1" },
    ...doiChan(1, X1, 0, { hong: [3, -8.2, 8.2], nguoc: 1.15, hep: 0.86, dau: 0.4 }), ...doiChan(2, X2, 110, { hong: [3, -8.2, 8.2], nguoc: 1.15, hep: 0.86, dau: 0.4 }),
  }, { tron: true }),
  ve: {
    outline: TRAI + net("chan2", doi(CHAN, D), 2) + net("minh2", doi(MINH, D), 2) + net("dau2", tron(X2, 3.3333, 2.3333), 2),
    "outline-duo": mo(0.3, mang("chan2", doi(CHANN, D), 2), mang("minh2", doi(MINH, D) + "Z", 2), mang("dau2", tron(X2, 3.3333, 2.3333), 2)) + TRAI + net("chan2", doi(CHAN, D)) + net("minh2", doi(MINH, D)) + net("dau2", tron(X2, 3.3333, 2.3333)),
    fill: mang("chan1", CHANT) + mang("minht1", MINHT) + mang("dau1", tron(X1, 3, 3)) + mang("chan2", doi(CHANT, DT), 2) + mang("minht2", doi(MINHT, DT), 2) + mang("dau2", tron(18.1729, 3, 3), 2),
    "fill-duo": mang("chan1", CHANT) + mang("minht1", MINHT) + mang("dau1", tron(X1, 3, 3)) + mo(0.4, mang("chan2", doi(CHANT, DT), 2), mang("minht2", doi(MINHT, DT), 2), mang("dau2", tron(18.1729, 3, 3), 2)),
  },
};
