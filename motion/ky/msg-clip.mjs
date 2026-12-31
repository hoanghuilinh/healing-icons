import { spec, track, net } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { mauDuong } from "./chats.mjs";
import { theoXien } from "./envelope-arrow-right.mjs";
import { tronNe, veTronNe } from "./msg-arrow-right.mjs";
// Kẹp xoay cả khối quanh tâm nó trong lúc trượt dọc mép tròn.
const KEP = "M19.6667 19V16.3333C19.6667 15.4133 18.92 14.6667 18 14.6667C17.08 14.6667 16.3333 15.4133 16.3333 16.3333V19.6667C16.3333 21.508 17.8253 23 19.6667 23C21.508 23 23 21.508 23 19.6667V17";
const [OX, OY] = [19.6667, 18.8333], O = `${OX} ${OY}`, MAU = mauDuong(KEP, 0.4), TI = 0.72;
// Mảng `bao`: khoảng hở lồi quanh cả chiếc kẹp, lúc nghỉ thu nhỏ nằm lọt trong lỗ gốc, lúc động nở ra để mép thân không nhô mũi nhọn vào kẽ giữa hai đầu dây.
const BAO = "M16.3333 16.3333C16.3333 15.4133 17.08 14.6667 18 14.6667C20.7 14.3 23 15.4 23 17.6C23 18.3 23 19 23 19.6667C23 21.508 21.508 23 19.6667 23C17.8253 23 16.3333 21.508 16.3333 19.6667Z".replace(/([\d.]+) ([\d.]+)/g, (_, x, y) => `${+(OX + (x - OX) * TI).toFixed(4)} ${+(OY + (y - OY) * TI).toFixed(4)}`);
const BK = Math.hypot(OX - 12, OY - 12), GOC = Math.atan2(OY - 12, OX - 12), DO = Math.PI / 180;
/** quanh: kẹp chạy dọc mép tròn bao nhiêu độ (âm là lên bên phải); lac: góc ngả riêng của kẹp; ra: xa tâm thêm mấy đơn vị; mep: biên phải và đáy mà kẹp không được vượt (bản trong khung). */
export const duMep = (dur, { quanh, lac, ra = "0L 0", than, mep, hep, khe = 1.65, v = 3 }) => {
  const Q = track("r", quanh, dur), L = track("r", lac, dur), R = track("tx", ra, dur), C = { o: "12 12", ...than }, B = theoXien(dur, C);
  const kep = khung(dur, O, undefined, (t) => {
    const q = tai(Q, t), r = tai(L, t), [cx, cy] = B(t)([12, 12]), a = GOC + q * DO, k = BK + tai(R, t);
    let tx = cx + k * Math.cos(a) - OX, ty = cy + k * Math.sin(a) - OY;
    if (mep && t > 0 && t < dur) {
      const c = Math.cos(r * DO), s = Math.sin(r * DO), xa = MAU.map(([x, y]) => [OX + (x - OX) * c - (y - OY) * s, OY + (x - OX) * s + (y - OY) * c]);
      tx = Math.min(tx, mep - 1 - Math.max(...xa.map((p) => p[0]))); ty = Math.min(ty, mep - 1 - Math.max(...xa.map((p) => p[1])));
    }
    return { tx, ty, r };
  });
  const M = theoXien(dur, kep);
  return { kep, bao: { o: O, up: "kep", s: `110S ${(1.07 / TI).toFixed(4)}, ${dur - 260}L ${(1.07 / TI).toFixed(4)}, ${dur - 60}G 1` }, ...tronNe(dur, { than: C, vat: (t) => MAU.map(M(t)), tren: [21.6667, 12], duoi: [12.6059, 21.6211], khe, hep, v }) };
};
const DUR = 940;
export default {
  y: "Kẹp tuột nhẹ xuống đáy rồi quăng mình trượt ngược lên theo mép tròn, sức nặng kéo nó đổ trở xuống như quả lắc, bong bóng bị kéo lăn theo, qua đà một chút rồi đứng yên",
  spec: spec(DUR, duMep(DUR, {
    quanh: "120S 7, 135L 7, 335S -44, 375L -44, 560S 9, 700G -4, 830G 0",
    lac: "120S 9, 135L 9, 340S -40, 390L -40, 575S 17, 720G -7, 860G 0",
    than: { r: "130S 3, 160L 3, 370S -9, 420L -9, 600S 11, 740G -3, 880G 0", tx: "130L 0, 340S -1.05, 420L -1.05, 600S .5, 740G 0", ty: "130L 0, 340S -.6, 420L -.6, 600S 0" },
    mep: 23.86, hep: [4, 16],
  }), { tron: true }),
  ve: veTronNe({
    khungNet: "M21.6667 12C21.6667 6.6615 17.3387 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6615 2.3333 12C2.3333 13.7584 2.8107 15.4027 3.6307 16.8225C4.204 17.8971 3.56 20.4388 2.3333 21.6667C4 21.7572 6.196 21.0039 7.1773 20.3692C7.8293 20.7455 8.8627 21.2441 10.216 21.5C10.7933 21.6093 11.3907 21.6667 12 21.6667C12.2061 21.6667 12.4039 21.6361 12.6059 21.6211",
    nen: "M2.3333 12C2.3333 6.6613 6.6613 2.3333 12 2.3333C17.3387 2.3333 21.6667 6.6613 21.6667 12C21.6667 12.2433 21.2211 12.9439 20.9928 12.7529C20.1825 12.0749 19.1388 11.6667 18 11.6667C15.4232 11.6667 13.3333 13.7565 13.3333 16.3333V19.6667C13.3333 20.2415 13.4099 20.7984 13.5533 21.3277C13.6612 21.7257 12.1943 21.6667 12 21.6667C11.3907 21.6667 10.7933 21.6093 10.216 21.5C8.8627 21.244 7.8293 20.7453 7.1773 20.3693C6.196 21.004 4 21.7573 2.3333 21.6667C3.56 20.4387 4.204 17.8973 3.6307 16.8227C2.8107 15.4027 2.3333 13.7587 2.3333 12Z",
    ho: `<path data-part="bao" fill="#000" stroke="#000" stroke-width="${6 * TI}" stroke-linejoin="round" d="${BAO}"/>` + netDen("kep", KEP, 6),
    phu: (c) => net("kep", KEP, c),
  }),
};
