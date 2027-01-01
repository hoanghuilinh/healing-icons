import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { ten } from "./arrows-opposite-direction-x.mjs";
import { lun } from "./circle-arrow-down.mjs";
import { CUNG, DIA, DIA9, V45 } from "./circle-coin-in.mjs";
import { DOLA, DOLA_NET, DOLA_TO, ep, khuyet, nghiSom, soi } from "./circle-dollar-down.mjs";
const S = soi("s", DOLA), A = ten("a", [23, 19.6667], [16.3333, 19.6667], [[19.6667, 16.3333], [19.6667, 23]], { them: 2, xoe: true });
const TEN = ["M19.6667 16.3333 23 19.6667 19.6667 23", "M23 19.6667H16.3333"];
const TENTO = "m16.3333 20.6667h4.2527l-1.6263 1.6263c-.3907.3907-.3907 1.0235 0 1.414s1.0235.3907 1.414 0l3.3333-3.3333c.3907-.3907.3907-1.0235 0-1.414l-3.3333-3.3333c-.1953-.1953-.4512-.2929-.7071-.2929s-.5117.0976-.7071.2929c-.3907.3907-.3907 1.0235 0 1.414l1.6263 1.6263h-4.2527c-.5521 0-1 .4479-1 1s.4479 1 1 1Z";
/** dola: [[mốc, dáng như ep], ...]; ngang về gần 0 là xu quay cạnh, hai bên mốc đó dùng F rồi O để chỉ thoáng qua. */
export const gat = (dur, { ten: t, khe, vong, dola }) => spec(dur, {
  ...nghiSom(dur), ...V45.di(dur, vong), vn: lun(dur, { h: 225, ...vong }, 10.6667),
  // Fill: đĩa khoét hiện trước khi hình nghỉ tắt và tắt sau khi hình nghỉ hiện, lỗ chữ không bị lấp.
  vf: { ...lun(dur, { h: 225, ...vong }, 10.6667), op: `0L 0, 1L 0, 2L 1, ${dur - 5}L 1, ${dur - 4}L 0` }, yf: { o: "12 12", op: `0L 1, 2L 1, 3L 0, ${dur - 7}L 0, ${dur - 6}L 1` },
  ...A.di(dur, t), kh: { o: "12 12", ...khe }, ...S.di(dur, dola.map(([m, d]) => [m, ep(d)])),
}, { tron: true });
const dola = net("yen", DOLA_NET) + S.net(1), lo = khuyet(TEN.join(""), true), mui = (c) => TEN.map((d) => net("yen", d, c)).join("") + A.net(c);
export default {
  y: "Như gạt công tắc: đồng tiền vặn nghiêng mình ép mũi tên lùi vào miệng vòng, ghì một nhịp, rồi khép phắt lại và bung rộng ra, cạnh xu quất trúng đuôi bắn tên ra ngoài, vòng giật lùi",
  spec: gat(920, {
    ten: {
      mui: "230S -4, 335L -4.1, 430S -.15, 510L -.15, 640S -.6, 840G -.13, 885G 0",
      duoi: "230S -2.4, 335L -2.5, 430S -.5, 510S 1, 640S -.6, 840G -.13, 885G 0",
      xoe: "230S 2, 335L 2, 430S -6, 510S 4, 640S 0, 840L 0, 885L 0",
      ty: "230S -.5, 335L -.5, 430S -.4, 510L -.4, 640S -.13, 840L -.13, 885G 0",
    },
    khe: { tx: "230S -2.5, 335L -2.5, 430S 0", ty: "230S -.4, 335L -.4, 430S 0" },
    dola: [["230S", { ngang: 0.7, r: -9, dat: [-1.35, -1.35] }], ["285L", { ngang: 0.66, r: -10, dat: [-1.35, -1.35] }], ["355F", { ngang: 0.45, r: -4, dat: [-1.2, -1.3] }], ["470O", { ngang: 1.16, r: 9, dat: [0, -0.4] }], ["510L", { ngang: 1.16, r: 9, dat: [0, -0.4] }], ["700S", { ngang: 0.94, r: -3 }], ["860G", {}]],
    vong: { he: "230S 9, 345L 9, 440S 8, 510L 8, 710S -1.5, 850G 0", he2: "345L 0, 440S 7, 510L 7, 710S -1.5, 850G 0", dat: "130L 0, 240S .4, 345L .4, 460S 1.5, 510L 1.5, 710S -.25, 850G 0" },
  }),
  ve: {
    outline: net("yen", DOLA_NET, 2) + S.net(2) + mui(1) + net("yen", CUNG) + V45.net(1),
    "outline-duo": khoet(lo, mang("vg", DIA9, 2, 'opacity=".3"'), "n") + dola + mui(1) + net("yen", CUNG) + V45.net(1),
    fill: mang("yf", "m13.3333 19.6667c0-1.6543 1.3457-3 3-3h.3516c-.0124-.11-.0183-.2213-.0183-.3333 0-.8015.3119-1.5547.8789-2.1211.5664-.5671 1.3196-.8789 2.1211-.8789s1.5547.3119 2.1211.8789l.5128.5127c.2309-.8715.3661-1.7816.3661-2.7249 0-5.8815-4.7852-10.6667-10.6667-10.6667S1.3333 6.1185 1.3333 12s4.7852 10.6667 10.6667 10.6667c.9927 0 1.9499-.1465 2.8623-.4017-.9081-.5163-1.5289-1.4811-1.5289-2.5983Zm-.3333-2.6667c0 .5521-.4479 1-1 1s-1-.4479-1-1v-.3333h-1.3333c-.5521 0-1-.4479-1-1s.4479-1 1-1h3.1667c.4596 0 .8333-.3737.8333-.8333s-.3737-.8333-.8333-.8333h-1.6667c-1.5625 0-2.8333-1.2708-2.8333-2.8333 0-1.5065 1.1816-2.7421 2.6667-2.8288v-.3379c0-.5521.4479-1 1-1s1 .4479 1 1v.3333h1.3333c.5521 0 1 .4479 1 1s-.4479 1-1 1h-3.1667c-.4596 0-.8333.3737-.8333.8333s.3737.8333.8333.8333h1.6667c1.5625 0 2.8333 1.2708 2.8333 2.8333 0 1.5065-1.1816 2.7421-2.6667 2.8288v.3379Z") + khoet(lo + S.net("#000"), mang("vf", DIA, 1, AN), "f") + mang("yen", TENTO, 2) + A.net(2),
    "fill-duo": khoet(lo, mang("vn", DIA, 2, 'opacity=".4"'), "n") + mang("yen", TENTO) + A.net(1) + mang("yen", DOLA_TO) + S.net(1),
  },
};
