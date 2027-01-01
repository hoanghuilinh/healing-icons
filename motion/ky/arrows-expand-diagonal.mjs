import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { muiCheo, chumCheo, veCheo, yen } from "./arrows-cross.mjs";
import { NEN } from "./arrows-expand.mjs";
import { gonMoc, gon, nutCua, hienDong } from "./arrow-trend-down.mjs";
import { doc } from "../ky-td/_td.mjs";
const DAI = 6 * Math.SQRT2;
/** a: mũi lên phải; b: mũi xuống trái (màu 2). */
export const A = muiCheo(1, -1, [20.3333, 3.6667], DAI, 6, DAI + 10), B = muiCheo(-1, 1, [3.6667, 20.3333], DAI, 6, DAI + 10);
/** Hai mũi và tấm nền mờ (Outline Duo): nền như cửa sổ bị hai mũi nắm hai góc mà kéo, góc nào đi theo mũi ấy. */
export const keoGoc = (dur, a, b) => {
  const P = doc("tx", a.mui, dur), Q = doc("tx", b.mui, dur), nut = nutCua(a.mui, b.mui), M = (f, nghi, sai) => gonMoc(f, dur, sai, nut, nghi, 4), lech = (t) => (P(t) - Q(t)) * Math.SQRT1_2 / 2;
  return { yen: yen(dur), ...chumCheo(dur, [{ p: "a", H: A, tam: DAI / 2, moc: a }, { p: "b", H: B, tam: DAI / 2, moc: b }]), nen: gon({ o: "12 12", tx: M(lech, 0, 0.03), ty: M((t) => -lech(t), 0, 0.03), s: M((t) => 1 + ((P(t) + Q(t)) * Math.SQRT1_2) / 16, 1, 0.003), op: hienDong(dur) }) };
};
const NET_A = net("yen", "M14.3333 3.6667H20.3333V9.6667") + net("yen", "M20.3333 3.6667 14.3333 9.6667"), net2 = (c) => net("yen", "M3.6667 14.3333V20.3333H9.6667", c) + net("yen", "M3.6667 20.3333 9.6667 14.3333", c), THU = 17 / 18;
const DUR = 950;
export default {
  y: "Hai mũi tên lùi vào giữa lấy đà, mũi trên phóng vụt lên góc trước, mũi dưới còn nén sâu thêm một nhịp rồi mới phóng xuống góc mình, hai đầu kéo hai góc bung rộng, rồi lần lượt lùi về chỗ",
  spec: spec(DUR, keoGoc(DUR, {
    mui: "116.67S -2.6, 133.33L -2.6, 233.33F 2.4, 283.33O 3.2, 400L 3.2, 616.67S -.4, 766.67S 0", duoi: "116.67S -1.1, 150L -1.1, 266.67F 1.4, 333.33O 2.4, 400L 2.4, 633.33S -.4, 783.33S 0", cup: "133.33L 0, 216.67F 8, 300O -3, 433.33S 0",
  }, {
    mui: "116.67S -1.6, 150L -1.6, 283.33S -3.4, 300L -3.4, 400F 2.4, 450O 3.2, 550L 3.2, 750S -.4, 900S 0", duoi: "116.67S -.7, 150L -.7, 283.33S -1.5, 316.67L -1.5, 433.33F 1.4, 500O 2.4, 550L 2.4, 766.67S -.4, 900S 0", cup: "300L 0, 383.33F 8, 466.67O -3, 600S 0",
  }), { tron: true }),
  ve: {
    outline: NET_A + veCheo("a", A) + net2(2) + veCheo("b", B, 2), "outline-duo": mo(0.3, mang("yen", NEN, 2), mang("nen", NEN, 2, AN)) + NET_A + net2(1) + veCheo("a", A) + veCheo("b", B),
    fill: mang("yen", "M20.3333 2.6667h-6c-.552 0-1 .448-1 1s.448 1 1 1h3.5853l-4.2933 4.2933c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4.2933-4.2933v3.5853c0 .552.448 1 1 1s1-.448 1-1V3.6667c0-.552-.448-1-1-1Z") + veCheo("a", A) + mang("yen", "M10.3733 13.6267c-.3907-.3907-1.024-.3907-1.4147 0l-4.2933 4.2933v-3.5853c0-.552-.448-1-1-1s-1 .448-1 1v6c0 .552.448 1 1 1H9.6667c.552 0 1-.448 1-1s-.448-1-1-1h-3.5853l4.2933-4.2933c.3907-.3907.3907-1.024 0-1.4147Z", 2) + veCheo("b", B, 2),
    "fill-duo": mo(0.4, mang("yen", "M10.0404 13.9596C9.8451 13.7643 9.5899 13.6667 9.3333 13.6667 9.0768 13.6667 8.8216 13.7643 8.6263 13.9596L4.6667 17.9192V14.6665C4.6667 14.1144 4.2188 13.6665 3.6667 13.6665 3.1145 13.6665 2.6667 14.1144 2.6667 14.6665V20.3332C2.6667 20.8853 3.1145 21.3332 3.6667 21.3332H9.3333C9.8855 21.3332 10.3333 20.8853 10.3333 20.3332 10.3333 19.7811 9.8855 19.3332 9.3333 19.3332H6.0807L10.0403 15.3736C10.4309 14.9829 10.4311 14.3501 10.0404 13.9596Z", 2), veCheo("b", B, 2, THU)) + mang("yen", "M20.3333 2.6667H14.6667C14.1145 2.6667 13.6667 3.1145 13.6667 3.6667 13.6667 4.2188 14.1145 4.6667 14.6667 4.6667H17.9193L13.9597 8.6263C13.5691 9.0169 13.5691 9.6497 13.9597 10.0403 14.3504 10.4308 14.9832 10.4309 15.3737 10.0403L19.3333 6.0807V9.3333C19.3333 9.8855 19.7812 10.3333 20.3333 10.3333 20.8855 10.3333 21.3333 9.8855 21.3333 9.3333V3.6667C21.3333 3.1145 20.8855 2.6667 20.3333 2.6667Z") + veCheo("a", A, 1, THU),
  },
};
