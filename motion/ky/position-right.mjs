import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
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
export default {
  y: "Hút bụi: tấm bên phải phồng má thở ra, rồi há miệng hút một hơi, cả đám chấm ùa sang phải chụm thành mũi nhọn lao vào miệng, tấm nghẹn bị dúi bẹp vào mép phải, rồi thở phào nhả chấm trôi về hàng",
  ...hutBui(940, {
    tam: "130S -.6, 175L -.6, 415S 1.5, 480L 1.5, 680S -.25, 790S 0",
    mep: "175L 0, 415S 1.2, 480L 1.2, 660S -.3, 780S 0", mieng: "130S 8, 170L 8, 270S -16, 390L -16, 450S 5, 490L 5, 660S 0",
    cham: ["185L 0, 415S 3.7, 480L 3.7, 720S -.4, 840S 0", "190L 0, 420S 5.25, 472L 5.25, 715S -.5, 840S 0", "195L 0, 425S 6.8, 465L 6.8, 710S -.6, 850S 0", "190L 0, 415S 6.5, 475L 6.5, 720S -.5, 850S 0", "180L 0, 405S 11.6, 470L 11.6, 720S -.7, 850S 0"],
  }),
};
