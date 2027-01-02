import { spec, net } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
import { luoi, nhan, veVien } from "./border-bottom.mjs";
// ===== Cửa thang máy: hai vạch là hai cánh cửa trượt khép vào, lùa hai chấm bên kẹp trúng chấm giữa, kẹt nên bật mở =====
const TRAI = 3.6667, PHAI = 20.3333, C = luoi((c, r) => c % 4 === 0 || (c !== 2 && r !== 2)), KHE = 0.5, s = (n) => +n.toFixed(2);
/** cua: mốc mỗi cánh khép vào; day: mốc chấm bên lúc đã bị lùa xong; cot: [chấm kề, chấm ngoài] mốc cột giữa bắn lên xuống; giua: cỡ chấm giữa { sx, sy }. */
export const cuaSap = (dur, { cua, bat, cot, giua }) => {
  const W = doc("tx", cua, dur), B = doc("tx", bat, dur);
  // Chấm bên đứng yên tới khi cửa còn cách KHE, rồi bị lùa theo cửa; buông ra thì theo mốc bat. Không bao giờ lọt ra sau cửa.
  const D = (t) => (t < 1 || t > dur - 1 ? 0 : Math.max(B(t), W(t) - 4.16667 + 2 + KHE)), dy = nhe({ x: { o: "0 0", tx: ghi(D, dur) } }).x.tx;
  const ten = { c12: dy, c32: nhan(dy, -1) }, E = doc("tx", cot[1], dur);
  // Nền nhạt: hai bên theo cửa, trên dưới vồng theo chấm ngoài cùng của cột giữa.
  const P = dangNe(dur, "n", giuNac(dur, (t) => [W(t), E(t)], [0.5, 0.5]), [0.01, 0.01]), nen = ([w, e]) => (w || e ? `M${s(3.33 + w)} 3.33Q12 ${s(3.33 - 2 * e)} ${s(20.67 - w)} 3.33V20.67Q12 ${s(20.67 + 2 * e)} ${s(3.33 + w)} 20.67Z` : "M20.6667 3.3333H3.3333V20.6667H20.6667Z");
  const bp = { ...P.bp, trai: { o: `${TRAI} 12`, tx: cua }, phai: { o: `${PHAI} 12`, tx: nhan(cua, -1) }, c22: { o: "12 12", ...giua } };
  for (const o of C) { if (ten[o.n]) bp[o.n] = { o: `${o.x} 12`, tx: ten[o.n] }; else if (o.r !== 2) bp[o.n] = { o: `12 ${o.y}`, ty: nhan(cot[o.r % 4 ? 0 : 1], Math.sign(o.r - 2)) }; }
  return {
    W, D, spec: spec(dur, bp, { tron: true }),
    ve: veVien({ vach: (c) => net("trai", `M${TRAI} ${TRAI}V${PHAI}`, c) + net("phai", `M${PHAI} ${TRAI}V${PHAI}`, c), nen: lopDang(P, nen, "mang", 2), nhom: C.map((o) => [o.n, [o]]) }),
  };
};
const { spec: sp, ve } = cuaSap(880, {
  cua: "115S -1.15, 140L -1.15, 305S 3.33, 350L 3.33, 520G -1.2, 660S .4, 780S 0", bat: "352L 0, 353L 1.66, 540G -1, 680S .3, 790S 0",
  cot: ["322L 0, 405O 1.15, 440L 1.15, 590G -.5, 720S .15, 800S 0", "342L 0, 425O 1.25, 452L 1.25, 610G -.5, 735S .15, 815S 0"],
  giua: { sx: "290L 1, 325S .75, 360L .75, 500G 1.12, 660S 1", sy: "283L 1, 336S 2.4, 360L 2.4, 500G .92, 660S 1" },
});
export default { y: "Cửa thang máy: hai cánh cửa hé ra rồi trượt sập vào, mỗi cánh lùa chấm của nó kẹp cứng chấm giữa, chấm giữa bị bóp phọt dài ra thúc cột chấm dồn lên xuống hai đầu, cửa vướng nên bật mở quá tay, chấm văng về rồi yên", spec: sp, ve };
