import { spec, net, mang, mo } from "./_dung.mjs";
import { NGHI, tuyen } from "./arrows-opposite-direction-x.mjs";
import { nuaVong, tenNua } from "./circle-half-arrow-up.mjs";
const N = nuaVong({ h: 90 }), A0 = tenNua(90);
// Thân dọc mà xoay thì mép răng cưa: bẻ ngang 1 đơn vị ở đoạn giấu cuối nét (tổng dài giữ nguyên) để lớp vẽ rộng ra.
const A = { ...A0, net: (c) => A0.net(c).replace("M12 16.3333L12 0.3333", "M12 16.3333V1.3333h1") };
// Bát tròn lăn tại chỗ trên đáy: xoay bao nhiêu thì tâm dời bấy nhiêu. Tên đi theo bát (bộ phận `g`), ngả ngược quanh đỉnh như chiếc đũa.
/** ten: { mui, duoi, xoe, x, nga }, bat: { lac, x, dat } (x dương là sang phải). */
export const batDu = (dur, { ten: { x = "1L 0", nga = "1L 0", ...t }, bat: { lac, x: bx, dat } }) => {
  const b = N.di(dur, { xoay: lac, ngangDat: tuyen(bx, -1), dat });
  return spec(dur, { ...NGHI(dur), ...b, vg: { ...b.vg, tx: bx }, g: { o: "12 16.3333", tx: x, r: nga }, ...A.di(dur, { ...t, up: "g" }) }, { tron: true });
};
const CUNG = "M21.6667 12c0 5.3387-4.328 9.6667-9.6667 9.6667-5.3387 0-9.6667-4.328-9.6667-9.6667", TEN = "M7.6667 12 12 16.3333 16.3333 12M12 16.3333V2.3333";
const DIA = "M2.3333 12a9.6667 9.6667 0 1 0 19.3333 0a9.6667 9.6667 0 1 0 -19.3333 0Z";
const TENTO = "m11.2929 17.0404c.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929l4.3333-4.3333c.3907-.3907.3907-1.0235 0-1.414s-1.0235-.3907-1.414 0l-2.6263 2.6263V2.3333c0-.5521-.4479-1-1-1s-1 .4479-1 1v11.586l-2.6263-2.6263c-.3907-.3907-1.0235-.3907-1.414 0s-.3907 1.0235 0 1.414l4.3333 4.3333Z";
const CUNGTO = "m21.6667 11c-.5521 0-1 .4479-1 1 0 4.7787-3.888 8.6667-8.6667 8.6667s-8.6667-3.888-8.6667-8.6667c0-.5521-.4479-1-1-1s-1 .4479-1 1c0 5.8815 4.7852 10.6667 10.6667 10.6667s10.6667-4.7852 10.6667-10.6667c0-.5521-.4479-1-1-1Z";
export default {
  y: "Như thả vào bát: mũi tên nhấc lên rồi rơi tọt xuống lòng bát, bát tròng trành lăn qua lăn lại trên đáy, tên ngả nghiêng theo như chiếc đũa, rồi cả hai đứng yên",
  spec: batDu(980, {
    ten: {
      mui: "190S -2.9, 215L -2.9, 345F 2.3, 420O 3.1, 620S 1.2, 800S -.2, 930G 0",
      duoi: "190S -1.15, 215L -1.15, 345F 2.3, 420O 4, 620S 1.2, 800S -.2, 930G 0",
      xoe: "190S -6, 215L -6, 345F -4, 420O 6, 620S 0, 800L 0, 930L 0",
      x: "345L 0, 460S .9, 625S -.75, 790S .3, 930S 0",
      nga: "350L 0, 490S -6, 655S 5, 810S -2, 950S 0",
    },
    bat: {
      dat: "340L 0, 420O 1, 620S -.1, 800S 0",
      lac: "345L 0, 460S 7, 625S -6, 790S 2.5, 940S 0",
      x: "345L 0, 460S 1, 625S -.9, 790S .4, 940S 0",
    },
  }),
  ve: {
    outline: net("yen", CUNG) + N.net(1) + net("yen", TEN, 2) + A.net(2),
    "outline-duo": mang("vg", DIA, 2, 'opacity=".3"') + net("yen", CUNG) + N.net(1) + net("yen", TEN) + A.net(1),
    fill: mang("yen", CUNGTO) + N.net(1) + mang("yen", TENTO, 2) + A.net(2),
    "fill-duo": mo(0.4, mang("yen", CUNGTO, 2) + N.net(2)) + mang("yen", TENTO) + A.net(1),
  },
};
