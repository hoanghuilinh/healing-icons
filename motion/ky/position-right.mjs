import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { roi } from "./position-bottom.mjs";
import { bonKieu, choCham, tamPhong } from "./position-center.mjs";
// ===== Hút bụi: tấm bên phải há miệng hút cả đám chấm ùa sang phải, mắc nghẹn bị dúi vào mép, rồi thở phào nhả ra =====
const TEN = ["c00", "c10", "c20", "c01", "c02", "c03", "c24", "c14", "c04"], DOI = { c24: "c20", c14: "c10", c04: "c00", c03: "c01" }; // hàng trên và hàng dưới đi như nhau
/** tam: tấm dời ngang; mep: mép trái lùi vào, mép trên và dưới nới ra một nửa; mieng: độ phồng của mép trái (độ, âm là há); cham: mốc dời ngang của chấm gần, giữa, xa ở hai hàng, rồi hai chấm bên và chấm giữa của cột trái. */
export const hutBui = (dur, { tam, mep, mieng, cham }) => {
  const f = [mep, mieng].map((m) => doc("tx", m, dur)), P = dangNe(dur, "o", (t) => f.map((g) => g(t)), [0.4, 4], { up: "ca", tranh: [tam] });
  const hinh = ([l, a]) => tamPhong([15.6667 + l, 3.6667 - l / 2, 20.3333, 20.3333 + l / 2], Math.min(1.3333, (4.6667 - l) / 2), [0, 0, 0, a], l || a ? 2 : 4);
  const C = Object.fromEntries(["c20", "c10", "c00", "c01", "c02"].map((n, i) => [n, { o: choCham(n).join(" "), tx: cham[i] }]));
  return { spec: spec(dur, { ca: { o: "20.3333 12", tx: tam }, ...P.bp, ...C }, { tron: true }), ve: bonKieu(P, hinh, TEN, C, DOI) };
};
/** Cú dúi: từ v đi thêm a trong khoảng t1 tới t2, tấm và chấm cùng nhịp. */
export const dui = (t1, t2, v, a) => `${t1}L ${v}, ${roi(t1, v, t2, v + a)}`;
export default {
  y: "Hút bụi: tấm bên phải phồng má thở ra, rồi há miệng hút một hơi, cả đám chấm ùa sang phải chụm thành mũi nhọn lao vào miệng, tấm nghẹn bị dúi bẹp vào mép phải, rồi thở phào nhả chấm trôi về hàng",
  ...hutBui(940, {
    tam: `125S -.45, 160L -.45, 270S 0, ${dui(395, 480, 0, 1.5)}, 515L 1.5, 700S -.25, 810S 0`,
    mep: `${dui(395, 480, 0, 0.8)}, 515L .8, 690S -.3, 800S 0`, mieng: "125S 5, 160L 5, 265S -13, 410L -13, 480S 4, 515L 4, 680S 0",
    cham: [`205L 0, 385S 1, ${dui(395, 480, 1, 2.2)}, 500L 3.2, 725S -.4, 850S 0`, `205L 0, 390S 2.6, ${dui(395, 480, 2.6, 2.2)}, 494L 4.8, 720S -.5, 850S 0`, `210L 0, 393S 4.2, ${dui(395, 480, 4.2, 2.2)}, 488L 6.4, 715S -.6, 860S 0`, `205L 0, 385S 4.6, ${dui(395, 480, 4.6, 2.2)}, 492L 6.8, 720S -.5, 860S 0`, `200L 0, 388S 9.9, ${dui(395, 480, 9.9, 1)}, 490L 10.9, 720S -.7, 860S 0`],
  }),
};
