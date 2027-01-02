import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { nhe } from "./download-2.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { noi } from "./follow-obj-up.mjs";
import { VO, KHOI, gon } from "./layout-move-to-bottom.mjs";
// Mũi tên là cần câu: chóp là tay cầm, đuôi hất lên kéo tấm. Tấm là một khối nghiêng, dời (bộ phận `tam`); má trái và hai thanh ngang là con của nó nên tấm rộng ra mà nét vẫn dày 2.
const T = { chop: [5.6667, 12], canh: [[8.3333, 9.3333], [8.3333, 14.6667]], duoi: [10.6667, 12] }, n4 = (v) => +v.toFixed(4);
const doi = (moc, f) => moc.split(",").map((x) => { const [g, v] = x.trim().split(" "); return `${g} ${n4(f(+v))}`; }).join(", ");
const TAM = { m: [13.6667, 17.6667, 4.3333], d: [14.3333, 18.3333, 5] };
// Bản gốc Fill Duo có đuôi dài thêm 0,3333: lùi cả nét thân động, đầu nét vẫn nằm dưới chóp.
const lechDuoi = (ve) => ({ ...ve, "fill-duo": ve["fill-duo"].replace(/(data-part="can"[^>]* d="M)5\.6667/, (_, a) => a + "6") });
/** ten: { mui, duoi, nghieng, cup }; tam: kênh của cả tấm (tx, ty, r); rong: má trái đi sang trái bao nhiêu so với tấm; ca: cả hộp. */
export const cauTam = (dur, { ten, tam, rong, ca: { o = "12 12", ...ca } }) => {
  const sx = doi(rong, (v) => (4 + v) / 4), bp = { tam: { o: "15.6667 12", ...tam }, ma: { o: "13.6667 12", up: "tam", tx: doi(rong, (v) => -v) }, nm: { o: "17.6667 12", up: "tam", sx }, nd: { o: "18.3333 12", up: "tam", sx } };
  const ve = (k, kieu, c = 1) => { const [x1, x2, n] = TAM[k], R = (a, b) => `M${x1} ${n4(12 + a)}H${x2}V${n4(12 + b)}H${x1}Z`, p = "n" + k; return kieu === "lo" ? den(p, R(-n, n)) : net("ma", `M${x1} ${n4(12 - n)}V${n4(12 + n)}`, c) + net("tam", `M${x2} ${n4(12 - n)}V${n4(12 + n)}`, c) + (kieu === "dac" ? mang(p, R(-n - 1, n + 1), c) : mang(p, R(-n - 1, 1 - n) + R(n - 1, n + 1), c)); };
  return {
    spec: spec(dur, { root: { o, ...ca }, ...nhe(tenKeo(dur, T, ten)), ...bp }, { tron: true }),
    ve: lechDuoi(noi({
      outline: ve("m", "net", 2) + veTen(T, 2) + net("hop", VO), "outline-duo": mo(0.3, khoet(ve("m", "lo"), mang("hop", VO, 2))) + ve("m", "net") + veTen(T) + net("hop", VO),
      fill: ve("m", "dac", 2) + veTen(T, 2) + net("hop", VO), "fill-duo": mo(0.4, mang("hop", KHOI, 2)) + ve("d", "dac") + veTen(T, 1, (p, d, x) => net(p, p === "cany" ? "M5.6667 12L11 12" : d, 1, x)),
    }, T)),
  };
};
export default {
  y: "Giật cần câu: tấm là con cá ghì đuôi mũi tên chúi xuống, rồi đuôi mũi tên hất mạnh lên, kéo tấm nhấc lên và xoè rộng gần gấp rưỡi sang trái, tấm quẫy nghiêng bên này rồi bên kia, rồi rơi bịch về chỗ cũ",
  ...gon(cauTam(940, {
    ten: { mui: "130S -.5, 160L -.5, 300O .55, 520L .55, 700S -.15, 830S 0", duoi: "130S -.6, 160L -.6, 310O 2, 535L 2, 695F 0", nghieng: "130S 8, 160L 8, 300O -16, 520L -14, 690S 4, 820S 0", cup: "160L 0, 290S -5, 520L -4, 680S 0" },
    tam: { tx: "130S .5, 175L .5, 335O -.35, 530L -.35, 680F 0", ty: "130S .9, 175L .9, 335O -.85, 530L -.85, 680F .6, 790S -.2, 880S 0", r: "130S 3, 175L 3, 300O -11, 430S 9, 550S -5, 680S 0" },
    rong: "175L 0, 335O 1.95, 530L 1.95, 680F 0", ca: { ty: "175L 0, 320O -.8, 530L -.6, 680F 0, 745O .8, 870S 0", tx: "175L 0, 320O -.5, 530L -.5, 700S .2, 850S 0" },
  })),
};
