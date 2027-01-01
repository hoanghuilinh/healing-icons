import { spec, net, mang, mo } from "./_dung.mjs";
import { gon, yenNghi } from "./arrow-trend-down.mjs";
import { tenCheo, veTen, netRong, DE, DE2, COT, TEN2 } from "./screen-sharing.mjs";
/** Các phần: trai (nửa màn trên trái vạch), phai (nửa màn dưới phải), vach. lac: kênh xoay chung của cả ba quanh đầu cổ. vach.d: vạch rút về phía trên phải. */
export const chem = (dur, { trai, phai, vach, lac, ten, tenDuo }) => {
  const M = (k) => gon({ o: "12 17", r: lac, ...k });
  return spec(dur, { yen: yenNghi(dur), trai: M(trai), phai: M(phai), vach: M(vach), ...tenCheo(dur, "t", 5.6667, { ...ten, up: "trai" }), ...tenCheo(dur, "f", 6, { ...tenDuo, up: "trai" }, 2.6667) }, { tron: true });
};
const TRAI = ["M7 17H5C3.5267 17 2.3333 15.8133 2.3333 14.3333V13.3333", "M12 3.6667H19C19.3916 3.6667 19.7635 3.7506 20.0984 3.9015"], PHAI = "M21.6667 7.9896V14.3333C21.6667 15.8133 20.4733 17 19 17H12";
const vach = (c) => net("vach", "M21.3333 2.6667 2.6667 21.3333", c), man = netRong("trai", ...TRAI) + netRong("phai", PHAI) + net("de", `${DE}${COT}`), ten = (c) => net("yen", "M2.3333 9.6667V3.6667H8.3333", c) + net("yen", "M2.6667 4 8.3333 9.6667", c) + veTen("t", 5.6667, c);
export const VE = {
  outline: man + ten(2) + vach(2),
  "outline-duo": mang("phai", "M11.5754 16.6667H18.6667C20.14 16.6667 21.3333 15.4668 21.3333 14V7.6131L20.976 7.2661 11.5754 16.6667ZM-2-2h0ZM26 26h0Z", 2, 'opacity=".3"') + mang("trai", "M5.3333 16.6667H7.3333L19.7597 4.2402C19.4255 4.0892 19.0573 4 18.6667 4H5.3333C3.86 4 2.6667 5.1999 2.6667 6.6667V14C2.6667 15.4668 3.86 16.6667 5.3333 16.6667ZM-2-2h0ZM26 26h0Z", 2, 'opacity=".3"') + man + ten(1) + vach(1),
  fill: man + ten(2) + vach(2),
  "fill-duo": mo(0.4, mang("trai", "M5 18H5.9681L20.8163 3.166C20.2787 2.8568 19.6639 2.6667 19 2.6667H5C2.9773 2.6667 1.3333 4.3067 1.3333 6.3333V14.3333C1.3333 16.36 2.9773 18 5 18ZM-2-2h0ZM26 26h0Z", 2), mang("phai", "M10.2422 18H19.0133C21.0293 17.9869 22.6667 16.3464 22.6667 14.3333V6.3333C22.6667 6.0976 22.6397 5.8692 22.5973 5.6458L10.2422 18ZM-2-2h0ZM26 26h0Z", 2)) + mang("de", DE2) + mang("yen", TEN2) + veTen("f", 6, 1, 2.6667) + vach(1),
};
const DUR = 1000;
export default {
  y: "Vạch chéo vừa rút lên thì mũi tên thò ra ngoài góc, vạch chém sập xuống chặn lại, mũi tên bị dồn tụt vào màn co rúm, cả màn lảo đảo qua lại trên cổ chân rồi mũi dè dặt nhích về chỗ",
  spec: chem(DUR, {
    vach: { d: "183.333S .42, 266.667L .42, 383.333F 0" }, lac: "366.667L 0, 450O 6, 566.667S -5, 700S 2.6, 816.667S -1, 900S 0",
    ten: { mui: "100S 1, 133.333L 1, 283.333O -.95, 366.667L -.95, 466.667O 2.6, 566.667L 2.6, 750S -.2, 866.667S 0", duoi: "133.333L 0, 300O -.8, 366.667L -.8, 466.667O .8, 566.667L .8, 750S 0", canh: "366.667L 1, 466.667O .8, 566.667L .8, 750S 1", gap: "366.667L 0, 466.667O 0, 566.667L 0, 750S 0" },
    tenDuo: { mui: "100S 1, 133.333L 1, 283.333O -3.1, 366.667L -3.1, 466.667O 2.2, 566.667L 2.2, 750S -.3, 866.667S 0", duoi: "133.333L 0, 300O -2.2, 366.667L -2.2, 466.667O 0", canh: "366.667L 1, 466.667O .8, 566.667L .8, 750S 1", gap: "366.667L 0, 466.667O 0, 566.667L 0, 750S 0" },
  }),
  ve: VE,
};
