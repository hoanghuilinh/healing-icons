import { spec, net, mang, mo } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
// ===== Dấu tích ngả ra hứng ô vuông lên nhánh dài như mặt vợt rồi hất trả =====
const TICH = [[3, 17.8547], [4.812, 19.6667], [9.3413, 13.7773]], E = TICH[1], TAM = [6, 6.6667], RAD = Math.PI / 180;
const DT = "M3 17.8547L4.812 19.6667L9.3413 13.7773", O = "M7.6667 3.6667H4.3333C3.597 3.6667 3 4.2636 3 5V8.3333C3 9.0697 3.597 9.6667 4.3333 9.6667H7.6667C8.403 9.6667 9 9.0697 9 8.3333V5C9 4.2636 8.403 3.6667 7.6667 3.6667Z";
const O_TO = "M7.6667 2.6667H4.3333C3.0447 2.6667 2 3.7113 2 5V8.3333C2 9.622 3.0447 10.6667 4.3333 10.6667H7.6667C8.9553 10.6667 10 9.622 10 8.3333V5C10 3.7113 8.9553 2.6667 7.6667 2.6667Z";
/** o, tich: mốc tx, ty, r (ô quanh tâm, dấu tích quanh khuỷu). Ô rơi sâu hơn `khe` thì bị dấu tích đỡ lại, dấu tích hất lên thì ô bị đẩy theo. */
export const hungO = (dur, { o, tich, d0 = {}, d1 = {}, khe = 0.6 }) => {
  const f = (m) => Object.fromEntries(["tx", "ty", "r"].map((k) => [k, m[k] ? doc("tx", m[k], dur) : () => 0])), T = f(tich), B = f(o);
  const diem = [0, 1, 2, 3, 4].map((i) => TICH[0].map((v, j) => v + ((E[j] - v) * i) / 4)).concat(Array.from({ length: 16 }, (_, i) => E.map((v, j) => v + ((TICH[2][j] - v) * (i + 1)) / 16)));
  const ho = (t, y) => { const c = Math.cos(T.r(t) * RAD), s = Math.sin(T.r(t) * RAD), C = Math.cos(B.r(t) * RAD), S = Math.sin(B.r(t) * RAD); return Math.min(...diem.map(([a, b]) => {
    const x = E[0] + T.tx(t) + (a - E[0]) * c - (b - E[1]) * s - TAM[0] - B.tx(t), z = E[1] + T.ty(t) + (a - E[0]) * s + (b - E[1]) * c - TAM[1] - y, u = Math.abs(x * C + z * S) - 1.6667, v = Math.abs(z * C - x * S) - 1.6667;
    return Math.hypot(Math.max(u, 0), Math.max(v, 0)) + Math.min(Math.max(u, v), 0) - 2.3333 - 1;
  })); };
  const ty = (t) => { let y = B.ty(t); while (ho(t, y) < khe && y > -8) y -= 0.02; return y; };
  const tc = (c) => net("tich", DT, c), hai = (a, b) => net("d0", "M13.6667 7H21.6667", a) + net("d1", "M13.6667 17H21.6667", b);
  return {
    do: { ho: (t) => ho(t, ty(t)), ty },
    spec: spec(dur, { o: { ...nhe({ o: { o: TAM.join(" "), ty: ghi(ty, dur) } }).o, tx: o.tx, r: o.r }, tich: { o: E.join(" "), ...tich }, d0: { o: "13.6667 7", ...d0 }, d1: { o: "21.6667 17", ...d1 } }),
    ve: {
      outline: hai(1, 2) + tc(2) + net("o", O), "outline-duo": mang("o", O, 2, 'opacity=".3"') + hai(1, 1) + tc(1) + net("o", O),
      fill: hai(1, 2) + tc(2) + mang("o", O_TO), "fill-duo": mo(0.4, hai(2, 2)) + mang("o", O_TO) + tc(1),
    },
  };
};
const { do: _, ...moi } = hungO(940, {
  o: { tx: "190L 0, 330S .4, 420L .4, 560S 0", ty: "130S -1.1, 150L -1.1, 300F 7, 400L 5.5, 530S -2.1, 555L -2.1, 690S .5, 830S 0", r: "262L 0, 345O -19, 395L -19, 530S 6, 690S -2, 830S 0" },
  tich: { tx: "264L 0, 350O -.7, 400L -.7, 480F .2, 620S 0", ty: "290L 0, 355O .7, 395L .7, 490S -1, 620S .3, 760S 0", r: "262L 0, 345O 21, 395L 21, 490S -13, 620S 5, 760S -1.5, 870S 0" },
  d0: { tx: "480L 0, 590O 1.1, 720S -.4, 860S 0" }, d1: { tx: "300L 0, 380O .9, 540S -.2, 700S 0" },
});
export default { y: "Hứng ô: ô vuông nhún lên rồi rơi xuống đè ngả dấu tích, nằm tựa lên nhánh dài như quả bóng nằm trên mặt vợt, dấu tích trĩu một nhịp rồi quất nhánh dài dựng dậy hất ô bay trả về hàng trên", ...moi };
export { _ as doKhe };
