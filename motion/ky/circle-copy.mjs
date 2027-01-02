import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { hienDong, yenNghi, gonMoc, nutCua } from "./arrow-trend-down.mjs";
import { dVong } from "./clone.mjs";
import { lun } from "./circle-arrow-down.mjs";
import { k60 } from "./repeat-2.mjs";
import { doc } from "../ky-td/_td.mjs";
// Hai vòng nhân đôi: vòng trước tròn đủ, nét luôn dày 2 kể cả lúc bẹp chéo (đĩa ngoài trừ đĩa trong); cung sau là một phần vòng cùng cỡ. Dùng chung với circle-copy-2.
const K = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, k === "o" ? m : k60(m)]));
const MO = (dur) => ({ vm: { o: "12 12", op: `0L 0, 1L 0, 2L 1, ${dur - 3}L 1, ${dur - 2}L 0` }, yen: { o: "12 12", op: `0L 1, 2L 1, 3L 0, ${dur - 5}L 0, ${dur - 4}L 1` } });
/** Bộ phận của vòng trước tâm c (bản Fill Duo tâm cd bán kính 8): v = { dat, doc, ngang } theo trục chéo 45 độ, mốc theo số khung. */
export const vongTruoc = (dur, c, cd, v) => { const L = { h: 45, ...K(v) }, vn = lun(dur, L, 8.3333, [c, c], 7.3333), vd = lun(dur, L, 8, [cd, cd], 7.3333), op = hienDong(dur); return { vn, vnh: { ...vn, op }, vd, vdh: { ...vd, op }, y2: yenNghi(dur), vl: lun(dur, L, 6.3333, [c, c], 7.3333), vg: lun(dur, L, 7.3333, [c, c], 7.3333), ...MO(dur) }; };
/** Bốn style: sau(màu) là nét cung sau, dia là đĩa cung sau ở Fill Duo (bộ phận `dia`), sauTo là hình gốc của Fill (bộ phận `y2`) kèm cung sau động, goc2 là hai path gốc của Fill Duo (vòng trước, lưỡi liềm). */
export const veHai = (c, cd, sau, dia, sauTo, goc2) => {
  const d = (r, x = c) => dVong(x, x, r)(), yen = net("yen", d(7.3333));
  const vong = yen + `<mask id="IDv" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48"><path data-part="vn" fill="#fff" d="${d(8.3333)}"/><path data-part="vl" fill="#000" d="${d(6.3333)}"/></mask><g data-lop="" mask="url(#IDv)">${mang("vm", "M-8-8h40v40h-40z", 1, AN)}</g>`;
  return {
    outline: sau(2) + vong, "outline-duo": mang("vg", d(7.3333), 2, 'opacity=".3"') + sau(1) + vong, fill: sauTo + mang("vnh", d(8.3333), 1, AN),
    "fill-duo": mang("y2", goc2[1]) + khoet(den("vd", d(8, cd)), mang("dia", dia, 1, AN), "s") + mo(0.4, mang("y2", goc2[0], 2), mang("vdh", d(8, cd), 2, AN)),
  };
};
const SAU = "M12.8852 3.1032C11.9107 2.624 10.8264 2.3333 9.6667 2.3333C5.616 2.3333 2.3333 5.6159 2.3333 9.6667C2.3333 10.8255 2.6241 11.9095 3.1033 12.8844";
/** Nắp (cung sau) và nồi (vòng trước). nap: kênh tx, ty, r; noi: dat, doc, ngang, lac (nồi dạt vuông góc đường chéo, dương là sang phải và lên). */
export const nap = (dur, { nap: n, noi: { lac, ...noi } }) => {
  const k = K(n), { r, ...d } = k, V = vongTruoc(dur, 14.3333, 14.6667, noi);
  if (lac) { const q = k60(lac), Q = doc("tx", q, dur); for (const p of new Set(["vn", "vnh", "vd", "vdh", "vl", "vg"].map((x) => V[x]))) { const X = doc("tx", p.tx, dur), Y = doc("ty", p.ty, dur), nut = nutCua(q, k60(noi.dat)); p.tx = gonMoc((t) => X(t) + Q(t) * Math.SQRT1_2, dur, 0.015, nut); p.ty = gonMoc((t) => Y(t) - Q(t) * Math.SQRT1_2, dur, 0.015, nut); } }
  return spec(dur, { ...V, nap: { o: "9.6667 9.6667", ...k }, naph: { o: "9.6667 9.6667", ...k, op: hienDong(dur) }, dia: { o: "9.3333 9.3333", ...d, op: hienDong(dur) } }, { tron: true });
};
export const VE = veHai(14.3333, 14.6667, (c) => net("nap", SAU, c), dVong(9.3333, 9.3333, 8)(), mang("y2", "M14.3333 22.6667c4.6024 0 8.3334-3.7307 8.3334-8.3334C22.6667 9.7307 18.9357 6 14.3333 6S6 9.7307 6 14.3333c0 4.6027 3.7309 8.3334 8.3333 8.3334") + mang("y2", "M3.1041 13.8841c-.3692 0-.724-.205-.8977-.5585-.5795-1.1784-.8731-2.4088-.8731-3.6588 0-4.5951 3.7383-8.3333 8.3334-8.3333 1.2513 0 2.483.2936 3.6601.8724.4955.2434.6999.8424.4557 1.3385-.2428.4961-.8437.7012-1.3385.4557-.8997-.442-1.8347-.6666-2.7773-.6666-3.4922 0-6.3334 2.8412-6.3334 6.3333 0 .9415.2247 1.8749.6674 2.776.2441.4961.0397 1.0951-.4558 1.3385-.1418.0703-.2922.1028-.4408.1028", 2) + net("naph", SAU, 2, AN), ["M14.6668 6.6667C10.2485 6.6667 6.6668 10.2484 6.6668 14.6667 6.6668 19.0849 10.2485 22.6667 14.6668 22.6667 19.0851 22.6667 22.6668 19.0849 22.6668 14.6667 22.6668 10.2484 19.0851 6.6667 14.6668 6.6667Z", "M6.6668 14.6667C6.6668 10.2484 10.2485 6.6667 14.6668 6.6667 15.4751 6.6667 16.2553 6.7865 16.9907 7.0094 15.9951 3.7245 12.9435 1.3333 9.3335 1.3333 4.9152 1.3333 1.3335 4.9151 1.3335 9.3333 1.3335 12.9434 3.7247 15.9949 7.0096 16.9905 6.7867 16.2551 6.6668 15.4749 6.6668 14.6667Z"]);
export default {
  y: "Nắp nồi: nồi thắt bụng rồi sôi phồng lên đội nắp, nắp kênh lạch cạch sang bên này rồi bên kia, bị hơi nhấc bổng, rồi sập xuống miệng làm cả nồi bẹp lún, dội nhẹ rồi yên",
  spec: nap(1000, {
    nap: {
      tx: "6S .7, 8L .7, 15S 2.3, 18L 2.3, 26S -1.1, 29L -1.1, 34S -1.15, 35L -1.15, 41F 2.1, 43O 2.45, 50S -.5, 58S 0",
      ty: "6S .7, 8L .7, 15S -1.1, 18L -1.1, 26S 2.3, 29L 2.3, 34S -1.15, 35L -1.15, 41F 2.1, 43O 2.45, 50S -.5, 58S 0",
      r: "8L 0, 15S 26, 18L 26, 26S -26, 29L -26, 34S 0, 43L 0, 50S 4, 58S 0",
    },
    noi: {
      dat: "6S .5, 8L .5, 15S 0, 20S .3, 26S 0, 30S .2, 34S -.6, 35L -.6, 40L -.4, 43O 1.6, 51S -.35, 59S 0", lac: "8L 0, 15S -1.3, 18L -1.3, 26S 1.3, 29L 1.3, 35S 0",
      doc: "6S -.06, 8L -.06, 15S .01, 20S -.02, 26S .01, 30S -.02, 34S .07, 40L .05, 43O -.13, 51S .03, 59S 0",
      ngang: "6S .03, 8L .03, 15S .01, 20S .02, 26S .01, 30S .02, 34S .03, 40L .03, 43O .07, 51S -.01, 59S 0",
    },
  }),
  ve: VE,
};
