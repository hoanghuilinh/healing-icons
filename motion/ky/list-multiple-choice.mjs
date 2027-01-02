import { spec, net, mang, mo } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
// ===== Con đội: hai nét của dấu nhân xoè bẹp rồi khép đứng như con đội xếp, đầu trên thúc vào đáy ô vuông =====
const L = 3 * Math.SQRT2, RAD = Math.PI / 180, O = "M7.6667 3.6667H4.3333C3.597 3.6667 3 4.2636 3 5V8.3333C3 9.0697 3.597 9.6667 4.3333 9.6667H7.6667C8.403 9.6667 9 9.0697 9 8.3333V5C9 4.2636 8.403 3.6667 7.6667 3.6667Z";
/** goc: mốc hai nét dựng thêm so với 45 độ (âm là bẹp); nhay: mốc chân dấu nhân rời đất; o: mốc ty của ô (hai đầu dấu nhân chặn ô, tính cả lúc ô nghiêng, không vào gần hơn `khe`), nghieng: mốc r của ô. */
export const conDoi = (dur, { goc, nhay, o, nghieng, d0, d1, khe = 0.75 }) => {
  const G = doc("r", goc, dur), N = doc("ty", nhay, dur), B = doc("ty", o, dur);
  const cao = (t) => L * Math.sin((45 + G(t)) * RAD), xy = (t) => 3 - cao(t) + N(t), R = nghieng ? doc("r", nghieng, dur) : () => 0;
  /** Khe từ hai đầu trên của dấu nhân tới ô đang dời y, nghiêng quanh giữa đáy. */
  const ho = (t, y) => { const a = R(t) * RAD, c = Math.cos(a), s = Math.sin(a), w = L * Math.cos((45 + G(t)) * RAD), h = 17 + xy(t) - cao(t) - 9.6667 - y; return Math.min(...[-w, w].map((x) => { const u = Math.abs(x * c + h * s) - 1.6667, v = Math.abs(h * c - x * s + 3) - 1.6667; return Math.hypot(Math.max(u, 0), Math.max(v, 0)) + Math.min(Math.max(u, v), 0) - 3.3333; })); };
  const oy = (t) => { let y = B(t); while (ho(t, y) < khe && y > -9) y -= 0.02; return y; };
  const nguoc = goc.replace(/([OGFPSL]) (-?)([\d.]+)/g, (_, c, d, v) => `${c} ${d ? "" : "-"}${v}`);
  const nhan = (c) => net("n1", "M3 14L9 20", c) + net("n2", "M3 20L9 14", c), dong = (a, b) => net("d0", "M13.6667 7H21.6667", a) + net("d1", "M13.6667 17H21.6667", b), dac = mang("o", "M7.6667 2.6667H4.3333C3.0447 2.6667 2 3.7113 2 5V8.3333C2 9.622 3.0447 10.6667 4.3333 10.6667H7.6667C8.9553 10.6667 10 9.622 10 8.3333V5C10 3.7113 8.9553 2.6667 7.6667 2.6667Z");
  return {
    do: { oy, khe: (t) => ho(t, oy(t)) },
    spec: spec(dur, { ...nhe({ x: { o: "6 17", ty: ghi(xy, dur) }, o: { o: "6 9.6667", ty: ghi(oy, dur) } }), ...{ n1: { o: "6 17", up: "x", r: goc }, n2: { o: "6 17", up: "x", r: nguoc }, d0: { o: "13.6667 7", ...d0 }, d1: { o: "13.6667 17", ...d1 } }, ...(nghieng ? { o: { ...nhe({ o: { o: "6 9.6667", ty: ghi(oy, dur) } }).o, r: nghieng } } : {}) }),
    ve: {
      outline: dong(1, 2) + nhan(2) + net("o", O), "outline-duo": mang("o", O, 2, 'opacity=".3"') + dong(1, 1) + nhan(1) + net("o", O),
      fill: dong(1, 2) + nhan(2) + dac, "fill-duo": mo(0.4, dong(2, 2)) + dac + nhan(1),
    },
  };
};
const { do: _, ...moi } = conDoi(900, {
  goc: "130S -7, 155L -7, 285F 22, 505L 22, 600S 1, 715S 4, 830S 0", nhay: "175L 0, 290F -1.3, 335O -1.55, 375L -1.55, 475F 0",
  o: "300L 0, 375O -2.2, 400L -2.2, 510F .2, 600S 1.3, 720S -.3, 840S 0", nghieng: "265L 0, 375O 5, 400L 5, 510F 0",
  d0: { r: "300L 0, 420O -8, 600S 5, 735S -1.5, 860S 0" }, d1: { ty: "515L 0, 605O .9, 730S -.25, 850S 0" },
});
export default { y: "Con đội xếp: hai nét dấu nhân xoè bẹp lấy đà, rồi khép phắt dựng đứng lên như con đội, đầu dấu thúc vào đáy ô vuông hất ô nẩy lên, ô rơi lại đúng đầu con đội còn đang đứng, đè nó xẹp xuống, rồi cả hai nhún về chỗ", ...moi };
export { _ as doKhe };
