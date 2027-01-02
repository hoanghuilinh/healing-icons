import { spec } from "./_dung.mjs";
import { luoiO, khungDut, veTrong, nhan } from "./grid-empty-obj-bottom-left.mjs";
// Cái miệng là khung nét đứt dưới phải. Ô a trên trái, b trên phải, c dưới trái.
export const O2 = { a: [3, 3, 9.6667, 9.6667], b: [14.3333, 3, 21, 9.6667], c: [3, 14.3333, 9.6667, 21] }, MIENG = [14.3333, 14.3333, 21, 21];
/** di: cả ô trôi về phía miệng; dan: ô giãn dài về phía miệng bao nhiêu, bề ngang thót lại theo (một số duy nhất nên ít nấc). them: kênh riêng của b; c soi lại qua đường chéo. */
export const baO = (dur, a, b, them = {}) => {
  const { tx, r, ...T } = them, hep = nhan(0.6, b.dan), noi = nhan(-0.15, b.dan);
  return luoiO(dur, O2, {
    a: { tx: a.di, ty: a.di, x1: a.dan, y1: a.dan },
    b: { ty: b.di, y1: b.dan, x0: hep, x1: noi, ...(tx ? { tx, r } : {}), ...T }, c: { tx: b.di, x1: b.dan, y0: hep, y1: noi, ...(tx ? { ty: tx, r: nhan(-1, r) } : {}), ...T },
  }, { sai: 0.35, yen: 0.14 });
};
/** Miệng: gan là góc phía giữa lưới, xa là góc đối diện, giua là chiều còn lại của hai góc bên. */
export const mieng = (dur, gan, xa, giua) => khungDut(dur, MIENG, { a: { tx: gan, ty: gan }, b: { tx: xa, ty: giua }, c: { tx: xa, ty: xa }, d: { tx: giua, ty: xa } });
const DUR = 900;
const L = baO(DUR, { di: "3L 0, 14S .9, 21L .9, 27S -1.2, 36S .3, 46S 0", dan: "3L 0, 14S 1, 21L 1, 26S 0" }, { di: "4L 0, 15S .9, 21L .9, 27S -1.2, 36S .3, 46S 0", dan: "4L 0, 15S 1.3, 21L 1.3, 26S 0" });
const K = mieng(DUR, "13S .6, 21L .6, 26S -.35, 32L -.35, 39O -.5, 47S .1, 53S 0", "13S 1.8, 21L 1.8, 26S -3.05, 32L -3.05, 39O .8, 47S -.15, 53S 0", "13S 1.1, 21L 1.1, 26S -.35, 32L -.35, 39O -.5, 47S .1, 53S 0");
export default {
  y: "Cái miệng đói: khung nét đứt ngửa ra góc há rộng hít một hơi, ba ô bị hút giãn dài về phía nó, nó chồm tới đớp hụt ngậm khít thành ô liền, ba ô giật lùi vào góc, rồi miệng nhả ra về chỗ",
  spec: spec(DUR, { ...L.bp, ...K.bp }, { tron: true }), ve: veTrong(L, K),
};
