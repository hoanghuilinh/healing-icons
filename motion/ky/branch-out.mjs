import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { ghiGon, hamMoc, vach, veVach } from "./caret-down.mjs";
// Nhánh là một nét liền dài quá chỗ mũi nghỉ VUON đơn vị, bớt đầu ngoài bằng `d` theo mốc của mũi nên mũi luôn dính và nét luôn dày 2.
// Thân chính là vạch oằn quanh chỗ nhánh mọc (`cho`), mũi của nó đi theo độ nghiêng cuối vạch.
const GOC = [5.3333, 11.6667], VUON = 9, DAI = 4.5525 + 2.0406 + 5.2293, THAN = [[1, 15], [21.6667, 15]], DO = 180 / Math.PI, so = (n) => +n.toFixed(4);
/** dai: mũi nhánh vọt ra (dương) hay rụt vào; nhanh: { r, ty } quanh gốc nhánh; oan: thân oằn xuống; than: { ty, r... } cả thân. */
export const bat = (D, { dai, nhanh, oan, than, cho = 0.3 }) => {
  const o = GOC.join(" "), f = hamMoc(dai, D), hien = { op: `0L 0, 1L 1, ${D - 2}L 1, ${D - 1}L 0` }, nghi = { op: `0L 1, 1L 0, ${D - 2}L 0, ${D - 1}L 1` };
  const g = hamMoc(oan, D), V = vach(D, "v", THAN, 0, g, { cho, up: "th" }), w = (THAN[1][0] - THAN[0][0]) / 8, cuoi = Math.atan2(-1, w) * DO;
  // Mũi thân nghiêng đúng bằng mảnh cuối của vạch, cùng lúc hiện với các mảnh.
  const u = 7 / 8, p = cho, k = (p * (1 - u) * (1 - (1 - u) ** 2 - p * p)) / (p * (1 - p) * (1 - (1 - p) ** 2 - p * p)), r = (t) => cuoi && Math.atan2(-g(t) * k, w) * DO;
  return spec(D, {
    nk: { o, ...nhanh }, ny: { o, ...nghi }, nt: { o, up: "nk", ...hien, d: ghiGon((t) => (1 - (DAI + f(t) - 0.15) / (DAI + VUON)) / 1.01, 0, D, D, 0.0008) }, nd: { o, up: "nk", ...hien, tx: dai },
    th: { o: "1 15", ...than }, ...V, vd: { o: "21.6667 15", up: "th", op: V.v0.op, r: ghiGon(r, 0, D, D, 0.15) },
  }, { tron: true });
};
const nhanhNet = (c) => net("nt", `M${GOC[0]} ${GOC[1]}L8.552 8.448C9.052 7.948 9.7307 7.6667 10.4373 7.6667H${so(15.6667 + VUON)}`, c, AN) + net("nd", "M12 4L15.6667 7.6667L12 11.3333", c, AN);
const thanNet = (nghi) => veVach("v", THAN).replace(/<path[^>]*data-part="vy"[^>]*>/, nghi) + net("vd", "M18 11.3333L21.6667 15L18 18.6667", 1, AN);
const nghiNet = (c) => net("ny", "M12 4L15.6667 7.6667L12 11.3333", c) + net("ny", "M15.6667 7.6667H10.4373C9.7307 7.6667 9.052 7.948 8.552 8.448L5.3333 11.6667", c);
const than = net("vy", "M21.6667 15H1") + net("vy", "M18 11.3333L21.6667 15L18 18.6667");
const N1 = "M5.3333 12.6667c.256 0 .512-.0973.7067-.2933l3.2187-3.2187c.3093-.3107.74-.488 1.1787-.488h2.8147l-1.96 1.96c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.6667-3.6667c.3907-.3907.3907-1.024 0-1.4147l-3.6667-3.6667c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l1.96 1.96h-2.8147c-.9787 0-1.9.3813-2.592 1.0747l-3.2187 3.2187c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933Z";
const T1 = "m22.3733 14.2933-3.6667-3.6667c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l1.96 1.96H1c-.552 0-1 .448-1 1s.448 1 1 1H19.252l-1.96 1.96c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.6667-3.6667c.3907-.3907.3907-1.024 0-1.4147Z";
export default {
  y: "Nhánh non nép sát xuống thân, rụt ngắn lại rồi bật tách ra vươn dài lên, thân chính bị giật oằn xuống ngay dưới gốc nhánh rồi nẩy về",
  spec: bat(900, {
    dai: "175S -2.2, 215L -2.2, 400O 4, 440L 4, 670S -.4, 860G 0",
    nhanh: { r: "175S 5, 215L 5, 390O -9, 440L -9, 660S 1, 850G 0", ty: "175S .3, 215L .3, 390O -.8, 440L -.8, 680S 0" },
    oan: "265L 0, 395O 2.4, 430L 2.4, 620S -.4, 800G 0", than: { tx: "175S .3, 600L .3, 800S 0", ty: "265L 0, 395O 1.2, 430L 1.2, 640S 0" },
  }),
  ve: {
    outline: nghiNet(2) + nhanhNet(2) + thanNet(than),
    "outline-duo": nghiNet(1) + nhanhNet(1) + thanNet(than),
    fill: mang("ny", N1, 2) + nhanhNet(2) + thanNet(mang("vy", T1)),
    "fill-duo": mo(0.4, mang("ny", N1, 2) + nhanhNet(2)) + thanNet(mang("vy", T1)),
  },
};
