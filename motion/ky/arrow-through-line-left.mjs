import { spec } from "./_dung.mjs";
import { tenManh } from "./arrow-down-to-line.mjs";
import { veXuyen } from "./arrow-through-line-down.mjs";
export const HINH = { mui: [3.6667, 12], huong: [-1, 0], dai: 17.3333, toi: 24, canh: (14 / 3) * Math.SQRT2 };
/** Đường gốc bản tô lúc nghỉ [fill, fill-duo]. */
const TEN = [
  "M21 11H6.0813l2.96-2.96c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-4.6667 4.6667c-.3907.3907-.3907 1.024 0 1.4147l4.6667 4.6667c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-2.96-2.96H21c.552 0 1-.448 1-1s-.448-1-1-1Z",
  "M21 11H6.0813L9.0413 8.04C9.432 7.6493 9.432 7.016 9.0413 6.6253 8.6507 6.2347 8.0173 6.2347 7.6267 6.6253L2.96 11.292C2.5693 11.6827 2.5693 12.316 2.96 12.7067L7.6267 17.3733C7.8213 17.568 8.0773 17.6667 8.3333 17.6667 8.5893 17.6667 8.8453 17.5693 9.04 17.3733 9.4307 16.9827 9.4307 16.3493 9.04 15.9587L6.08 12.9987H21C21.552 12.9987 22 12.5507 22 11.9987 22 11.4467 21.552 10.9987 21 10.9987V11Z",
];
/** Hai nửa vạch là cửa trượt thụt vào hốc tường: dat: đầu ngoài dạt ra, mo1, mo2: nửa trên, nửa dưới ngắn lại mấy đơn vị từ đầu trong. */
const chia = (m, k) => m.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => `${+((x * k) / 1.01).toFixed(4)}`);
export const cuaTruot = (dat, mo1, mo2) => ({ vd: { o: "13 3.6667", ty: dat.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => `${-x}`), d: chia(mo1, 1 / 8.3333) }, vn: { o: "13 20.3333", ty: dat, d: chia(mo2, 1 / 4.3333) } });
const DUR = 1000;
export default {
  y: "Hai nửa vạch là cửa trượt: mở thụt vào hai đầu cho mũi tên lùi ra ngoài, mũi tên khép cánh phóng vút qua cửa, cửa trượt đóng lại sau lưng chạm nhẹ vào thân rồi yên",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "35L 0, 260S -11.7, 300L -11.7, 430F .6, 480O 2.4, 550L 2.4, 740S -.4, 890S 0", duoi: "35L 0, 260S -1.9, 320L -1.9, 460F .5, 530O 4.4, 570L 4.2, 760S -.5, 900S 0", cup: "25L 0, 110S 20, 190L 20, 270S 4, 300L 4, 355S 20, 430L 20, 510O -7, 700S 0",
    }),
    ...cuaTruot("80S 1.5, 425L 1.5, 535F 0, 600O .5, 720S 0", "80S 4.1, 425L 4.1, 535F 0, 600O .9, 720S 0", "80S .2, 425L .2, 535F 0"),
  }, { tron: true }),
  ve: veXuyen(HINH, TEN, { vd: "M13 3.6667V12", vn: "M13 20.3333V16" }),
};
