import { net, mang } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { gon, gonMoc, nutCua } from "./arrow-trend-down.mjs";
import { nacHinh, veNac, viet, chac, diemChac, thanNhanh, CHAC } from "./split-3.mjs";
const C = Math.SQRT1_2, TRON = (x) => `M${x - 1} ${x}a1 1 0 0 1 2 0a1 1 0 0 1-2 0Z`, Q = 9.6667;
const ve4 = (v) => { const H = chac(v); return [viet(thanNhanh(H, H.p))]; };
const NGHI = {
  net: ["M14.6667 3.6667H20.3333V9.3333M12 21.6667v-8.5627c0-.7067.2813-1.3853.7813-1.8853l7.552-7.552"],
  fill: ["m20.3333 2.6667h-5.6667c-.5521 0-1 .4479-1 1s.4479 1 1 1h3.2527l-5.8451 5.8451c-.6927.6927-1.0743 1.6133-1.0743 2.5924v8.5625c0 .5521.4479 1 1 1s1-.4479 1-1v-8.5625c0-.4381.1784-.8679.4883-1.1784l5.8451-5.8451v3.2527c0 .5521.4479 1 1 1s1-.4479 1-1V3.6667c0-.5521-.4479-1-1-1Z"],
};
NGHI.duo = NGHI.fill;
const DAU = "m3.6667 10.3333c-.5521 0-1-.4479-1-1V3.6667c0-.5521.4479-1 1-1h5.6667c.5521 0 1 .4479 1 1s-.4479 1-1 1h-4.6667v4.6667c0 .5521-.4479 1-1 1Z";
/** Mốc viết bằng số khung 60 Hz. than: dáng chạc cây; c1 (chấm ngoài), c2 (chấm trong), dau (mũi đứt): { ra: đi ra theo đường chéo lên trái, nhay: nhấc khỏi đường chéo, r }. */
export const thuLoi = (dur, { than, c1, c2, dau, root }, gom = {}) => {
  const di = ({ ra, nhay, r }, o) => { const a = k60(ra), b = nhay && k60(nhay), R = doc("tx", a, dur), N = b ? doc("tx", b, dur) : () => 0, nut = nutCua(a, b); return gon({ o, tx: gonMoc((t) => (N(t) - R(t)) * C, dur, 0.02, nut), ty: gonMoc((t) => -(N(t) + R(t)) * C, dur, 0.02, nut), r: r && k60(r) }); };
  const B = nacHinh(dur, CHAC, than, diemChac, { root, ...gom, them: { cham1: di(c1, "7 7"), cham2: di(c2, `${Q} ${Q}`), dau: di(dau, "3.6667 3.6667") } });
  const cham = (c) => mang("cham1", TRON(7), c) + mang("cham2", TRON(Q), c), nhe = (c) => net("dau", "M9.3333 3.6667H3.6667V9.3333", c) + cham(c);
  return { spec: B.spec, ve: veNac(B.nac, ve4, NGHI, { them: { outline: nhe(2), "outline-duo": nhe(1), fill: mang("dau", DAU, 2) + cham(2), duoMo: mang("dau", DAU, 2) + cham(2) } }) };
};
const DUR = 1000;
export default {
  y: "Thử lối trái: cây ngả theo, hai chấm nối nhau húc mũi tên đứt hai lần, lần sau dồn hết sức đẩy nó ra tận góc, không thủng nên bị dội ngược về tông vào thân, hất cả nhánh phải vọt dài lên góc rồi về chỗ",
  ...thuLoi(DUR, {
    than: { x: "9S -1.2, 13S -.6, 20S -1.7, 24L -1.7, 30F -.9, 36O .6, 41L .6, 52S -.2, 58S 0", y: "9S .4, 13S .2, 20S .7, 24L .7, 30S 1.2, 36O 0", vp: "9S -1.8, 13S -1.4, 20S -3.3, 30L -3.4, 36O 2.9, 41L 2.9, 52S -.5, 58S 0", gp: "9S -5, 13S -4, 20S -8, 30L -8, 36O 1, 41L 1, 52S 0" },
    c1: { ra: "2L 0, 7F 1.2, 10O 2.4, 14S .8, 17F 1.7, 21O 4.15, 24L 4.1, 30F -.2, 34O .5, 46S 0" },
    c2: { ra: "3L 0, 8F 1, 11O 2, 15S .6, 18F 1.6, 21O 3.8, 24L 3.8, 30F -.6, 34O .8, 46S 0" },
    dau: { ra: "7L 0, 10O 1.6, 14S .4, 17L .7, 21O 3.5, 24L 3.5, 30F -.7, 36L -.8, 47S .2, 55S 0" },
  }),
};
