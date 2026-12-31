import { spec, net, mang, den } from "./_dung.mjs";
import { mauDuong } from "./chats.mjs";
import { phongBiNe, theoXien, vePhongBi } from "./envelope-arrow-right.mjs";
const LONG = "M14.3333 23C14.3333 23 15.2427 15.012 23 14.3333C21.0933 16.5867 23 21 18 21", NHAT = "M23.0172 14.3152C20.7253 16.4068 24.0631 22.4592 14.9624 20.6791 17.0985 15.094 21.5264 14.3375 23.0172 14.3152Z";
const DAC = "M23.888 13.8729C23.7019 13.5136 23.332 13.302 22.9128 13.3371 14.4401 14.0787 13.3503 22.7987 13.3399 22.8865 13.2773 23.4353 13.6719 23.9308 14.2201 23.9933 14.2592 23.9979 14.2969 23.9999 14.3347 23.9999 14.836 23.9999 15.2683 23.6236 15.3268 23.1132 15.3327 23.0616 15.3649 22.8048 15.4503 22.4149 15.5667 21.852 16.0416 20.0207 17.1041 18.8124 17.1041 18.8124 16.6667 20.5207 16.9379 21.9999H18C22.0664 21.9999 22.5585 19.3527 22.918 17.4197 23.0951 16.4692 23.2617 15.5721 23.7631 14.9789 24.0248 14.6697 24.0741 14.2329 23.888 13.8729Z";
const MAU = mauDuong(LONG, 0.4);
/** Lông vũ cù mép thư: long là chuyển động của lông (gốc nên đặt ở đầu bút). */
export const cuThu = (dur, { long, than, nap, hep = [5.5, 9] }) => { const L = theoXien(dur, long); return { ...phongBiNe(dur, { than, nap, vat: (t) => MAU.map(L(t)), y: 10.4667, x: 11.0365, hep, khe: 1.3, v: 3, che: (l, m) => ({ tx: Math.max(0, l), ty: Math.max(0, m) * 1.5 + (l > 0 ? 3 * l : Math.min(2.6, -l * 0.9) + 9 * Math.min(1, Math.max(0, (-l - 3.3) / 0.9))) }) }), long }; };
const DUR = 960;
export default {
  y: "Lông vũ ngả ra rồi quẹt dọc mép dưới lá thư sang trái, quẹt ngược lại một cái nữa như cù, thư nhột co rúm mình lên, vặn vẹo hai cái, nắp thư há ra khép vào như cười, rồi lông thu về",
  spec: spec(DUR, cuThu(DUR, {
    long: { o: "14.3333 23", tx: "110S 0, 310S -5, 460S -1.8, 600S -4.8, 830G 0", ty: "0L 0, 100G -.16, 957L -.16, 959L 0", r: "110S -8, 215S 6, 310S -4, 385S -16, 460S -8, 530S 5, 610S -3, 720S -9, 850G 0" },
    than: { o: "10 3.3333", sy: "150L 1, 310S .85, 460S .93, 600S .87, 780G 1.02, 890G 1", sx: "150L 1, 310S .97, 600S .97, 780G 1", r: "150L 0, 310S 3.5, 460S -3.5, 600S 2.8, 760G -.8, 870G 0" },
    nap: "170L 0, 325S -1.9, 475S -.1, 620S -1.8, 780G .2, 880G 0",
  }), { tron: true }),
  ve: vePhongBi({
    y: 10.4667, x: 11.0365, ho: den("long", DAC, 'stroke="#000" stroke-width="4" stroke-linejoin="round"') + den("che", "M30 11.5H22.7L18.75 12.6L16.7 13.8V40H30Z"),
    dau: (c) => (c === 1 ? mang("long", NHAT, 2, 'opacity=".3"') : "") + net("long", LONG, c), dauT: (c) => mang("long", DAC, c),
  }),
};
