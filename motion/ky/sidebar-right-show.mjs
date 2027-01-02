import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { VO, KHOI, gon } from "./layout-move-to-bottom.mjs";
import { muiV } from "./sidebar-left-hide.mjs";
// Vách là cái tủ nặng bước từng chân: đầu vách và chân vách dời ngang riêng, thành một phép xiên nên nét vẫn dày 2 và hai đầu luôn nằm đúng trên viền hộp.
const T = { chop: [7, 12], canh: [[10.3333, 8.6667], [10.3333, 15.3333]], huong: -1 }, DO = 180 / Math.PI;
/** dau, chan: mốc đầu và chân vách dời ngang (âm là thanh bên rộng ra); mui: như `muiV`; ca: cả hộp. */
export const khiengTu = (dur, { dau, chan, mui, ca: { o = "12 12", ...ca } }) => {
  const [D, C] = [dau, chan].map((m) => doc("tx", m, dur)), M = muiV(dur, T, mui);
  const khoi = (d, x, c) => khoet(den("vach", `M${x} -6H-40V30H${x}Z`), mang("hop", d, c)), v = (c) => net("vach", "M15.6667 3.6667V20.3333", c) + M.ve((p, d) => net(p, d, c));
  return {
    do: { D, C },
    spec: spec(dur, { root: { o, ...ca }, ...nhe({ vach: { o: "15.6667 12", tx: ghi((t) => (D(t) + C(t)) / 2, dur), k: ghi((t) => Math.atan((C(t) - D(t)) / 16.6667) * DO, dur) }, ...M.bp }) }, { tron: true }),
    ve: {
      outline: v(2) + net("hop", VO), "outline-duo": mo(0.3, khoi(VO, 15.6667, 2)) + v(1) + net("hop", VO),
      fill: M.ve((p, d) => net(p, d, 2)) + khoi(VO, 14.6667) + net("hop", VO), "fill-duo": mo(0.4, mang("hop", KHOI, 2)) + khoi(KHOI, 14.6667) + M.ve((p, d) => net(p, d)),
    },
  };
};
export default {
  y: "Khiêng tủ: mũi V giật sang trái ra hiệu, vách như cái tủ nặng bước theo, đầu vách ngả sang trái trước, rồi chân vách lê theo vượt lên, rồi cả vách đứng thẳng, thanh bên rộng gần gấp đôi, giữ một nhịp rồi vách trượt về",
  ...gon(khiengTu(900, {
    dau: "120S .7, 165L .7, 275S -3.1, 330L -3.1, 450S -4.4, 560L -4.4, 730G .4, 860S 0", chan: "120S .7, 245L .7, 385S -4.75, 460S -4.4, 585L -4.4, 755G .3, 870S 0",
    mui: { tx: "120S .9, 135L .9, 215O -1.1, 275S -.9, 280L -.9, 360O -2, 570L -2, 750G .3, 870S 0", cup: "135L 0, 205O 9, 275S 0, 365O 9, 470S 0" },
    ca: { tx: "165L 0, 275S -.4, 320L -.4, 430S -1, 560L -1, 740G .3, 860S 0" },
  })),
};
