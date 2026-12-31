import { spec, net, den } from "./_dung.mjs";
import { mauDuong } from "./chats.mjs";
import { theoXien } from "./envelope-arrow-right.mjs";
import { thanNe, veThanNe } from "./message.mjs";
// Dây kẹp chia hai khúc: vòng trên và vòng dưới, gối nhau trên đoạn thẳng bên trái, nên siết vào hay nhả ra nét vẫn dày 2.
const TREN = "M19 17.6667V15C19 14.08 18.2533 13.3333 17.3333 13.3333C16.4133 13.3333 15.6667 14.08 15.6667 15V17.3333", DUOI = "M15.6667 16V18.3333C15.6667 20.1747 17.1587 21.6667 19 21.6667C20.8413 21.6667 22.3333 20.1747 22.3333 18.3333V15.6667", O = "19 17.5";
const MAU = [...mauDuong(TREN, 0.4), ...mauDuong(DUOI, 0.4)];
const lo = (p, d) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
// Mảng `bao`: khoảng hở lồi quanh cả chiếc kẹp, lúc nghỉ thu nhỏ nằm lọt trong lỗ gốc, lúc động nở ra để mép thân không nhô mũi nhọn vào kẽ giữa hai đầu dây.
const TI = 0.84, BAO = "M15.6667 15C15.6667 14.08 16.4133 13.3333 17.3333 13.3333L18.2 13.5L22.3333 15.6667V18.3333C22.3333 20.1747 20.8413 21.6667 19 21.6667C17.1587 21.6667 15.6667 20.1747 15.6667 18.3333Z".replace(/([\d.]+) ([\d.]+)/g, (_, x, y) => `${+(19 + (x - 19) * TI).toFixed(4)} ${+(17.5 + (y - 17.5) * TI).toFixed(4)}`).replace(/V[\d.]+/, `V${(17.5 + 0.8333 * TI).toFixed(4)}`);
// Mảng `che` đi theo kẹp nhưng không xoay: bên kia chiếc kẹp luôn là khoảng trống, góc thân không sót lại thành mảnh vụn khi kẹp lộn vòng.
/** kep: chuyển động cả chiếc kẹp (tx, ty, r quanh tâm); siet: [vòng trên, vòng dưới] dãy mốc dời dọc dây; than: bong bóng quanh chóp đuôi. */
export const lonKep = (dur, { kep, siet: [tren, duoi], than, hep = [2, 6], tan = [640, 860], khe = 1.65 }) => {
  const M = theoXien(dur, { o: O, ...kep });
  const t = { than: { o: "7.6667 21.6667", ...than }, vat: (t) => MAU.map(M(t)), tren: [21.6667, 11.3659], duoi: [11.6732, 18.4616], khe };
  return {
    // Outline không có mảng nhạt nên nét đuôi (duoin) dừng ở khuỷu, không thò đoạn ngang ngắn như móc câu.
    duoin: thanNe(dur, { ...t, hep: [hep[0], 1.2] }).duoi,
    kep: { o: O, deu: 360, ...kep }, kt: { o: O, up: "kep", ty: tren }, kd: { o: O, up: "kep", ty: duoi }, che: { o: O, tx: kep.tx, ty: kep.ty }, bao: { o: O, up: "kep", s: `110S ${(1.07 / TI).toFixed(4)}, ${tan[0]}L ${(1.07 / TI).toFixed(4)}, ${tan[1]}G 1` },
    ...thanNe(dur, { ...t, hep }),
  };
};
/** Một vòng lộn đều tay từ góc a lúc t0 tới góc b lúc t1: vọt lên tốc độ đều trong 50 ms, hãm trong 70 ms, để không khung nào quay quá 21 độ. */
export const lon = (t0, a, t1, b, len = 50, ham = 70) => { const T = t1 - t0, v = 1 / (T - (len + ham) / 2), q = (x) => (x < len ? (v * x * x) / (2 * len) : x > T - ham ? 1 - (v * (T - x) ** 2) / (2 * ham) : v * (x - len / 2)); return Array.from({ length: 24 }, (_, i) => `${(t0 + (T * (i + 1)) / 24).toFixed(1)}L ${(a + (b - a) * q((T * (i + 1)) / 24)).toFixed(2)}`).join(", "); };
const DUR = 940;
const ve = veThanNe({
  khungNet: "M21.6667 11.3659V5.6667C21.6667 4.1947 20.4733 3 19 3H5C3.5267 3 2.3333 4.1947 2.3333 5.6667V15C2.3333 16.472 3.5267 17.6667 5 17.6667H7.6667V21.6667L11.6732 18.4616",
  nen: "M5 3H19C20.4733 3 21.6667 4.1947 21.6667 5.6667V11.9031C21.6667 12.1766 21.1701 12.3168 20.9297 12.0263C20.0736 10.9923 18.7803 10.3333 17.3333 10.3333C14.7565 10.3333 12.6667 12.4231 12.6667 15V18.4615L7.6667 21.6667V17.6667H5C3.5267 17.6667 2.3333 16.472 2.3333 15V5.6667C2.3333 4.1947 3.5267 3 5 3Z",
  ho: `<path data-part="bao" fill="#000" stroke="#000" stroke-width="${6 * TI}" stroke-linejoin="round" d="${BAO}"/>` + lo("kt", TREN) + lo("kd", DUOI) + den("che", "M18 15H48V48H18Z"), phu: (c) => net("kt", TREN, c) + net("kd", DUOI, c),
});
// Nền gốc của Outline Duo dứt sớm hơn khoảng hở một chút ở cạnh phải: che bớt mẩu đó để lúc đổi sang hình động không giật.
ve["outline-duo"] = ve["outline-duo"].replace("</mask>", `${den("che", "M20.4 12H48V48H20.4Z")}</mask>`);
ve.outline = ve.outline.replace('data-part="duoi"', 'data-part="duoin"');
export default {
  y: "Kẹp ngả lấy đà rồi tung khỏi góc, lộn trọn một vòng trên không, bập vào góc bong bóng rồi hai vòng dây siết chặt lại, ấn bong bóng chúi xuống phía đó rồi bật về",
  spec: spec(DUR, lonKep(DUR, {
    kep: { r: `125S 14, 140L 14, ${lon(140, 14, 520, -365)}, 640G -358, 780G -360`, tx: "140S .2, 160L .2, 330O -1.3, 510F -.2, 640G 0", ty: "140S .3, 160L .3, 330O -2.6, 510F .3, 640G 0" },
    siet: ["140S -.5, 495L -.5, 580O 1, 630L 1, 780G -.15, 880G 0", "140S .3, 495L .3, 580O -.1, 630L -.1, 780G 0"],
    than: { r: "160L 0, 310O -3, 380L -3, 495G -2, 600O 5, 640L 5, 790G -1.5, 910G 0", tx: "495L 0, 600O -.75, 640L -.75, 790G .1, 910G 0" },
  }), { tron: true }),
  ve,
};
